import sys


def play(rows, speeds):
    rows = sorted(tuple(r) for r in rows)
    n = len(rows)
    work = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n):
        seen = set()
        for k in range(i, n):
            for size in range(1, len(rows[k]) + 1):
                seen.add(rows[k][:size])
            work[i][k + 1] = len(seen)
    best = [0.0] + [float("inf")] * n
    for v in speeds:
        best = [min(max(best[i], work[i][k] / v) for i in range(k + 1)) for k in range(n + 1)]
    return best[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, s = data[at], data[at + 1]
        at += 2
        speeds = data[at:at + s]
        at += s
        rows = []
        for _ in range(n):
            size = data[at]
            rows.append(data[at + 1:at + 1 + size])
            at += 1 + size
        print("%.6f" % play(rows, speeds))


main()
