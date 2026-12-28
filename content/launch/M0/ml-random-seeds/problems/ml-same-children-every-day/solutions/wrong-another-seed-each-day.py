import sys
import numpy as np


def lunch_helpers(seed, days, n, k):
    rng = np.random.default_rng(seed)
    plan = []
    for day in range(days):
        rng = np.random.default_rng(seed + day)
        plan.append(rng.choice(n, size=k, replace=False))
    plan = np.array(plan)
    return plan, len(np.unique(plan))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        seed, days, n, k = (int(x) for x in data[at:at + 4])
        at += 4
        plan, seen = lunch_helpers(seed, days, n, k)
        print(int(seen))
        for row in plan:
            print(" ".join(str(int(x)) for x in row))


main()
