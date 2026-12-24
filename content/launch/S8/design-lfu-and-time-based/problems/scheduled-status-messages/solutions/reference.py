import sys
from bisect import bisect_left, bisect_right, insort


class StatusPlan:
    def __init__(self):
        self.times = {}
        self.status = {}

    def schedule(self, person, time, status):
        replaced = 1 if (person, time) in self.status else 0
        if not replaced:
            insort(self.times.setdefault(person, []), time)
        self.status[(person, time)] = status  # viz: add
        return replaced

    def cancel(self, person, time):
        had = 0
        if (person, time) in self.status:
            del self.status[(person, time)]
            times = self.times[person]
            del times[bisect_left(times, time)]
            had = 1
        return had  # viz: del

    def status_at(self, person, time):
        times = self.times.get(person, [])
        at = bisect_right(times, time)
        found = self.status[(person, times[at - 1])] if at else 0
        return found  # viz: ask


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
