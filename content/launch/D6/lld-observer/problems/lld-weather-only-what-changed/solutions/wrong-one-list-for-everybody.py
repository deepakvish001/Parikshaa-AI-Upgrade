class Change:
    def __init__(self, part, value):
        self.part, self.value = part, value


class Display:
    def update(self, changes):
        raise NotImplementedError


class Screen(Display):
    def __init__(self):
        self._values = {}

    def update(self, changes):
        for change in changes:
            self._values[change.part] = change.value

    def lines(self):
        return [f"{part}={self._values[part]}" for part in sorted(self._values)]


class Station:
    def __init__(self):
        self._values = {}
        self._asked = {}

    def subscribe(self, display, parts):
        self._asked.setdefault(display, set()).update(parts)

    def unsubscribe(self, display, parts):
        asked = self._asked.get(display, set())
        asked.difference_update(parts)
        if not asked:
            self._asked.pop(display, None)

    def measure(self, readings):
        changed = sorted(p for p, v in readings.items() if self._values.get(p) != v)
        self._values.update(readings)
        told = 0
        ready = {}
        for display, parts in self._asked.items():
            key = tuple(p for p in changed if p in parts)
            news = ready.setdefault(key, [Change(p, readings[p]) for p in key])
            if news:
                display.update(news)
                told += 1
        return told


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
