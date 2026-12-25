import sys
import math


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    plan = {}
    out = []
    for i in range(q):
        kind, a = data[2 + 2 * i], data[3 + 2 * i]
        plan[a] = plan.get(a, 0) + (1 if kind == 1 else -1)
        if plan[a] == 0:
            del plan[a]
        last = max(plan)
        total = sum(c * float(k) ** (h - last) for h, c in plan.items())
        out.append(last + math.ceil(math.log(total) / math.log(k) - 1e-12))
    print("\n".join(map(str, out)))


main()
