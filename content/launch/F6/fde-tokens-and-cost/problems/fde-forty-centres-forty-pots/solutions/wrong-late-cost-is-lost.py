import json
from datetime import datetime, timedelta


class Budgets:
    def __init__(self, limits, hold):
        self.limits, self.hold = limits, timedelta(seconds=hold)
        self.booked = {}   # pot -> top-ups minus costs
        self.held = {}     # pot -> {call: (time of start, worst)}
        self.calls = {}    # call -> its pot, or None when it was refused
        self.finished = set()

    def _pot(self, centre, at):
        now = datetime.strptime(at, "%Y-%m-%dT%H:%M:%SZ")
        return (centre, (now + timedelta(hours=5, minutes=30)).strftime("%Y-%m")), now

    def start(self, call, centre, at, worst):
        if call in self.calls:
            return self.calls[call] is not None
        pot, now = self._pot(centre, at)
        if worst > self.left(centre, at):
            self.calls[call] = None
            return False
        self.calls[call] = pot
        self.held.setdefault(pot, {})[call] = (now, worst)
        return True

    def finish(self, call, cost):
        pot = self.calls.get(call)
        if pot is None or call in self.finished:
            return
        self.finished.add(call)
        if self.held[pot].pop(call, None) is None:
            return
        self.booked[pot] = self.booked.get(pot, 0) - cost

    def top_up(self, centre, at, amount):
        pot, _ = self._pot(centre, at)
        self.booked[pot] = self.booked.get(pot, 0) + amount

    def left(self, centre, at):
        pot, now = self._pot(centre, at)
        fresh = {c: h for c, h in self.held.get(pot, {}).items() if now - h[0] < self.hold}
        self.held[pot] = fresh
        return self.limits.get(centre, 0) + self.booked.get(pot, 0) - sum(worst for _, worst in fresh.values())


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        budgets, out = Budgets(case["limits"], case["hold"]), []
        for name, *rest in case["events"]:
            answer = getattr(budgets, name)(*rest)
            if name in ("start", "left"):
                out.append(answer)
        print(json.dumps(out))


main()
