import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    everybody = frozenset(range(1, n + 1))
    used = {frozenset(data[2 + i:2 + i + k]) for i in range(0, n, k)}
    teams = [frozenset(t) for t in combinations(range(1, n + 1), k)]
    days = len(teams) * k // n - 1
    plan = []

    def fill(day, free):
        if not free:
            plan.append(day)
            if len(plan) == days or fill([], everybody):
                return True
            plan.pop()
            return False
        # a new day starts with the first team that is still open, a team with the first free child
        first = min(free) if day else None
        for t in teams:
            if t in used or not t <= free or (first is not None and first not in t):
                continue
            used.add(t)
            if fill(day + [t], free - t):
                return True
            used.discard(t)
            if first is None:
                return False
        return False

    if days:
        fill([], everybody)
    print(days)
    for day in plan:
        print(*[c for t in day for c in sorted(t)])


main()
