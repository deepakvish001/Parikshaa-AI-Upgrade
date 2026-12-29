class Listener:
    def hear(self, train, text):
        raise NotImplementedError


class Station:
    def __init__(self, gap):
        pass  # TODO

    def add_platform(self, name, coaches):
        return False

    def add_listener(self, listener):
        pass

    def plan(self, train, coaches, arrival, departure):
        return ""

    def delay(self, train, minutes):
        return ""

    def cancel(self, train):
        return False

    def platform_of(self, train):
        return ""

    def board(self, platform):
        return []

    def conflicts(self, platform, arrival, departure):
        return []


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
