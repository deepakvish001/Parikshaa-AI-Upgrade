import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, C, s = data[:4]
    t = data[4:4 + n]
    g = data[4 + n:4 + 2 * n]
    rest = data[4 + 2 * n:]
    rules = [(rest[2 * i] - 1, rest[2 * i + 1] - 1) for i in range(m)]
    best = [n]

    def go(done, workers, used, last):
        if len(done) == n:
            best[0] = min(best[0], workers)
            return
        for j in range(n):
            if j in done or any(y == j and x not in done for x, y in rules):
                continue
            need = used + t[j] + (s if last != g[j] else 0)
            done.add(j)
            if workers > 0 and need <= C:
                go(done, workers, need, g[j])
            else:
                go(done, workers + 1, t[j], g[j])
            done.remove(j)

    go(set(), 0, 0, 0)
    print(best[0])


main()
