class Listener:
    def hear(self, train, text):
        raise NotImplementedError


class Train:
    def __init__(self, name, coaches, arrival, departure):
        self.name, self.coaches = name, coaches
        self.arrival, self.departure = arrival, departure
        self.platform = None

    def shift(self, minutes):
        self.arrival += minutes
        self.departure += minutes


class Station:
    def __init__(self, gap):
        self._gap = gap
        self._platforms = {}
        self._trains = {}
        self._line = []
        self._listeners = []
        self._texts = []

    def _on(self, platform):
        found = [t for t in self._trains.values() if t.platform == platform]
        return sorted(found, key=lambda t: t.arrival)

    def _seat(self, train, first):
        """Try the platform it had, then all of them; else the end of the line."""
        old, waited = train.platform, train in self._line
        train.platform = None
        for name in ([first] if first else []) + list(self._platforms):
            if train.coaches <= self._platforms[name] and not self.conflicts(name, train.arrival, train.departure):
                train.platform = name
                break
        if waited:
            self._line.remove(train)
        if train.platform is None:
            self._line.append(train)
            if not waited:
                self._texts.append((train.name, "waits"))
        elif train.platform != old:
            self._texts.append((train.name, "platform " + train.platform))

    def _settle(self):
        """Every train in the line once; those that stay keep their order."""
        for train in list(self._line):
            self._seat(train, None)

    def _speak(self):
        texts, self._texts = self._texts, []
        for train, text in texts:
            for listener in self._listeners:
                listener.hear(train, text)

    def add_platform(self, name, coaches):
        if name in self._platforms:
            return False
        self._platforms[name] = coaches
        self._settle()
        self._speak()
        return True

    def add_listener(self, listener):
        self._listeners.append(listener)

    def plan(self, train, coaches, arrival, departure):
        if train in self._trains:
            return "known"
        self._trains[train] = Train(train, coaches, arrival, departure)
        self._seat(self._trains[train], None)
        self._speak()
        return self.platform_of(train)

    def delay(self, train, minutes):
        found = self._trains.get(train)
        if found is None:
            return "unknown"
        self._texts.append((train, f"late {minutes}"))
        self._speak()
        found.shift(minutes)
        self._seat(found, found.platform)
        self._settle()
        self._speak()
        return self.platform_of(train)

    def cancel(self, train):
        found = self._trains.pop(train, None)
        if found is None:
            return False
        if found in self._line:
            self._line.remove(found)
        self._texts.append((train, "cancelled"))
        self._settle()
        self._speak()
        return True

    def platform_of(self, train):
        if train not in self._trains:
            return "unknown"
        return self._trains[train].platform or "wait"

    def board(self, platform):
        return [f"{t.name}:{t.arrival}-{t.departure}" for t in self._on(platform)]

    def conflicts(self, platform, arrival, departure):
        return [t.name for t in self._on(platform)
                if arrival < t.departure + self._gap and t.arrival < departure + self._gap]


# ---- The program around your classes. ----
class Speaker(Listener):
    def __init__(self, name):
        self.name = name

    def hear(self, train, text):
        print(f"{self.name}: {train} {text}")


class Screen(Listener):
    def __init__(self, name, station):
        self.name, self.station = name, station

    def hear(self, train, text):
        print(f"{self.name}: {train} at {self.station.platform_of(train)}")


def main():
    station = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "station":
            station = Station(int(a[0]))
            continue
        if name == "speaker":
            station.add_listener(Speaker(a[0]))
            continue
        if name == "screen":
            station.add_listener(Screen(a[0], station))
            continue
        if name == "platform":
            r = station.add_platform(a[0], int(a[1]))
        elif name == "plan":
            r = station.plan(a[0], int(a[1]), int(a[2]), int(a[3]))
        elif name == "delay":
            r = station.delay(a[0], int(a[1]))
        elif name == "cancel":
            r = station.cancel(a[0])
        elif name == "where":
            r = station.platform_of(a[0])
        elif name == "board":
            r = " ".join(station.board(a[0])) or "-"
        else:
            r = " ".join(station.conflicts(a[0], int(a[1]), int(a[2]))) or "-"
        print(("yes" if r else "no") if isinstance(r, bool) else r)


main()
