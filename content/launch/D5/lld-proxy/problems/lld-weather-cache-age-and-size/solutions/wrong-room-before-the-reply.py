class Weather:
    def report(self, city):
        raise NotImplementedError


class Clock:
    def now(self):
        raise NotImplementedError


class CachedWeather(Weather):
    def __init__(self, real, clock, max_age, max_size):
        self._real = real
        self._clock = clock
        self._max_age = max_age
        self._max_size = max_size
        self._kept = {}  # city -> (answer, fetched at), oldest last call first

    def report(self, city):
        now = self._clock.now()
        old = self._kept.get(city)
        if old is not None:
            self._keep(city, old)
            if now - old[1] <= self._max_age:
                return old[0]
        if old is None and len(self._kept) >= self._max_size:
            self._make_room(now)
        answer = self._real.report(city)
        if answer == "down":
            return "down" if old is None else old[0]
        if old is None and len(self._kept) >= self._max_size:
            self._make_room(now)
        self._keep(city, (answer, now))
        return answer

    def _keep(self, city, entry):
        """Puts the entry at the end: its city was asked for just now."""
        self._kept.pop(city, None)
        self._kept[city] = entry

    def _make_room(self, now):
        leave = [c for c, (_, at) in self._kept.items() if now - at > self._max_age]
        for city in leave or [next(iter(self._kept))]:
            del self._kept[city]

    def forget(self, city):
        return self._kept.pop(city, None) is not None

    def cities(self):
        return list(self._kept)


# ---- The program around your classes. ----
class Minutes(Clock):
    def __init__(self):
        self.minute = 0

    def now(self):
        return self.minute


class Station(Weather):
    def __init__(self):
        self.works, self.degrees, self.log = True, {}, []

    def report(self, city):
        self.log.append(city)
        return f"{city}:{self.degrees.get(city, 0)}" if self.works else "down"


def main():
    clock, station, caches = Minutes(), Station(), {}
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "cache":
            caches[a[0]] = CachedWeather(station, clock, int(a[1]), int(a[2]))
        elif cmd == "ask":
            print(caches[a[0]].report(a[1]))
        elif cmd == "forget":
            print("yes" if caches[a[0]].forget(a[1]) else "no")
        elif cmd == "cities":
            print(" ".join(caches[a[0]].cities()) or "-")
        elif cmd == "temp":
            station.degrees[a[0]] = int(a[1])
        elif cmd == "tick":
            clock.minute += int(a[0])
        elif cmd == "log":
            print(" ".join(station.log) or "-")
            station.log.clear()
        else:
            station.works = cmd == "up"


main()
