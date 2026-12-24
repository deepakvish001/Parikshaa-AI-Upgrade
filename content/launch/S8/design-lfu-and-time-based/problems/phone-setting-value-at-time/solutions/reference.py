import sys
from bisect import bisect_right


class SettingsLog:
    def __init__(self):
        self.times = {}
        self.values = {}

    def change(self, setting, time, value):
        times = self.times.setdefault(setting, [])
        values = self.values.setdefault(setting, [])
        old = values[-1] if values else -1
        times.append(time)
        values.append(value)  # viz: change
        return old

    def value_at(self, setting, time):
        times = self.times.get(setting, [])
        at = bisect_right(times, time)
        found = self.values[setting][at - 1] if at else -1
        return found  # viz: ask


def main():
    data = iter(sys.stdin.read().split())
    log = SettingsLog()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        setting = int(next(data))
        time = int(next(data))
        if op == "S":
            out.append(log.change(setting, time, int(next(data))))
        else:
            out.append(log.value_at(setting, time))
    print("\n".join(map(str, out)))


main()
