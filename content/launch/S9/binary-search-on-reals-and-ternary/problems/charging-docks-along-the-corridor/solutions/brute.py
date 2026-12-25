import sys
import math


def main():
    n, k, *v = map(int, sys.stdin.read().split())
    points = [(v[2 * i], v[2 * i + 1]) for i in range(n)]
    seen = {}

    def radius(group):
        if group not in seen:
            inside = [points[i] for i in group]
            low = min(x for x, y in inside)
            high = max(x for x, y in inside)
            for _ in range(80):
                third = (high - low) / 3
                a, b = low + third, high - third
                if max(math.hypot(a - x, y) for x, y in inside) < max(math.hypot(b - x, y) for x, y in inside):
                    high = b
                else:
                    low = a
            seen[group] = max(math.hypot(low - x, y) for x, y in inside)
        return seen[group]

    best = [float("inf")]

    def place(i, groups, worst):
        if worst >= best[0]:
            return
        if i == n:
            best[0] = worst
            return
        for g in range(len(groups)):
            old = groups[g]
            groups[g] = old + (i,)
            place(i + 1, groups, max(worst, radius(groups[g])))
            groups[g] = old
        if len(groups) < k:
            groups.append((i,))
            place(i + 1, groups, max(worst, radius((i,))))
            groups.pop()

    place(0, [], 0.0)
    print("%.9f" % best[0])


main()
