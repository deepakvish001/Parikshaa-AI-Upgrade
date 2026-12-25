import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    roads = [tuple(int(x) for x in data[1 + 3 * k:4 + 3 * k]) for k in range(n - 1)]
    parents = {p for p, _, _ in roads}
    best = -1
    for add in product(*[range(c + 1) for _, _, c in roads]):
        total = sum(add)
        if best != -1 and total >= best:
            continue
        time = [0] * (n + 1)
        for i in range(2, n + 1):
            p, t, _ = roads[i - 2]
            time[i] = time[p] + t + add[i - 2]
        if len({time[v] for v in range(1, n + 1) if v not in parents}) == 1:
            best = total
    print(best)


main()
