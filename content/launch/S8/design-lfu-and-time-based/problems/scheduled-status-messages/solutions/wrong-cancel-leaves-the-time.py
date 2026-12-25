import sys
from bisect import bisect_left, bisect_right


class StatusPlan:
    def __init__(self):
        self.times = {}
        self.status = {}

    def schedule(self, person, time, status):
        replaced = 1 if (person, time) in self.status else 0
        times = self.times.setdefault(person, [])
        at = bisect_left(times, time)
        if at == len(times) or times[at] != time:
            times.insert(at, time)
        self.status[(person, time)] = status
        return replaced

    def cancel(self, person, time):
        had = 0
        if (person, time) in self.status:
            del self.status[(person, time)]
            had = 1
        return had

    def status_at(self, person, time):
        times = self.times.get(person, [])
        at = bisect_right(times, time)
        found = self.status.get((person, times[at - 1]), 0) if at else 0
        return found


def main():
    data = iter(sys.stdin.read().split())
    plan = StatusPlan()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        person = int(next(data))
        time = int(next(data))
        if op == "S":
            out.append(plan.schedule(person, time, int(next(data))))
        elif op == "C":
            out.append(plan.cancel(person, time))
        else:
            out.append(plan.status_at(person, time))
    print("\n".join(map(str, out)))


main()
