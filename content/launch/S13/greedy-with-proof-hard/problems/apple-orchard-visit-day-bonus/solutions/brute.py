import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    b = data[2:2 + m]
    rows = [(data[2 + m + 2 * i], data[3 + m + 2 * i]) for i in range(n)]
    best = {0: 0}
    for t in range(1, m + 1):
        new = dict(best)
        for mask, income in best.items():
            for i, (d, w) in enumerate(rows):
                if t <= d and not mask >> i & 1:
                    to = mask | 1 << i
                    value = income + w + b[t - 1]
                    if value > new.get(to, -1):
                        new[to] = value
        best = new
    print(max(best.values()))


main()
