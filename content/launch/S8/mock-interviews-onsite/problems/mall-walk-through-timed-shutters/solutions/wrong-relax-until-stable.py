import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    lanes = [data[2 + 5 * i:7 + 5 * i] for i in range(m)]
    best = [float("inf")] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for x, y, w, p, c in lanes:
            for a, b in ((x, y), (y, x)):
                if best[a] == float("inf"):
                    continue
                t = best[a]
                if t % (p + c) >= p:
                    t += p + c - t % (p + c)
                if t + w < best[b]:
                    best[b] = t + w
                    changed = True
    print(best[n] if best[n] < float("inf") else -1)


main()
