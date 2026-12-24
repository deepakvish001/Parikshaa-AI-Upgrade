import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, a, b, c = data[:5]
    streets = [data[5 + 3 * i:8 + 3 * i] for i in range(m)]

    def times(source):
        best = [10**18] * (n + 1)
        best[source] = 0
        changed = True
        while changed:
            changed = False
            for p, q, w in streets:
                for u, v in ((p, q), (q, p)):
                    if best[u] + w < best[v]:
                        best[v] = best[u] + w
                        changed = True
        return best

    one, two, three = times(a), times(b), times(c)
    options = [(max(one[x], two[x]) + three[x], x) for x in range(1, n + 1)]
    minute, x = min(options)
    print(-1) if minute >= 10**18 else print(minute, x)


main()
