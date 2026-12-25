import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    here = {}
    for _ in range(next(data)):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            here[a] = here.get(a, 0) + b
            if here[a] == 0:
                del here[a]
            continue
        best = None
        for p in [a, b] + [x for x in here if a <= x <= b]:
            cost = 0
            for x, many in here.items():
                cost += many * abs(x - p)
            if best is None or (cost, p) < best:
                best = (cost, p)
        print(best[1], best[0])


main()
