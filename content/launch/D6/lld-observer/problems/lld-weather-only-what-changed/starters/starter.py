class Change:
    def __init__(self, part, value):
        self.part, self.value = part, value


class Display:
    def update(self, changes):
        raise NotImplementedError


class Screen(Display):
    def update(self, changes):
        pass  # TODO

    def lines(self):
        return []


class Station:
    def subscribe(self, display, parts):
        pass

    def unsubscribe(self, display, parts):
        pass

    def measure(self, readings):
        return 0


# ---- The program around your classes. ----
class Tape(Display):
    def __init__(self, name, log):
        self.name, self.log = name, log

    def update(self, changes):
        self.log.append(self.name + "[" + ",".join(f"{c.part}={c.value}" for c in changes) + "]")
        changes.clear()


def main():
    station, displays, log = Station(), {}, []
    parts, readings = [], {}
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "screen":
            displays[a[0]] = Screen()
        elif command == "tape":
            displays[a[0]] = Tape(a[0], log)
        elif command == "show":
            print(" ".join(displays[a[0]].lines()) or "-")
        elif command == "measure":
            for i in range(1, len(a), 2):
                readings[a[i]] = int(a[i + 1])
            log.clear()
            told = station.measure(readings)
            print(told, *log)
            readings.clear()
        else:
            parts.extend(a[2:])
            if command == "subscribe":
                station.subscribe(displays[a[0]], parts)
            else:
                station.unsubscribe(displays[a[0]], parts)
            parts.clear()


main()
