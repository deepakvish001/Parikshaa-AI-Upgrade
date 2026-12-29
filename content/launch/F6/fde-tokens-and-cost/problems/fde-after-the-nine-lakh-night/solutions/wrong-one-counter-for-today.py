import json


class SpendGuard:
    def __init__(self, soft, hard, tell):
        self.soft, self.hard, self.tell = soft, hard, tell
        self.total = {}
        self.sent = set()

    def _once(self, kind, day):
        if (kind, day) not in self.sent:
            self.sent.add((kind, day))
            self.tell(kind, day, self.total.get(day, 0))

    def allow(self, day, worst):
        if day not in self.total:
            self.total = {day: 0}
        if self.total.get(day, 0) + worst <= self.hard:
            return True
        self._once("stop", day)
        return False

    def spent(self, day, cost):
        if day not in self.total:
            self.total = {day: 0}
        self.total[day] = self.total.get(day, 0) + cost
        if self.total[day] >= self.soft:
            self._once("warn", day)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        told, allowed = [], []
        guard = SpendGuard(case["soft"], case["hard"], lambda kind, day, total: told.append([kind, day, total]))
        for kind, day, amount in case["events"]:
            if kind == "ask":
                allowed.append(guard.allow(day, amount))
            else:
                guard.spent(day, amount)
        print(json.dumps({"allowed": allowed, "told": told}, sort_keys=True))


main()
