import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    flights = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    big = 10**9
    best = [[big] * (4 * (k + 1)) for _ in range(n + 1)]
    best[1][0] = 0
    changed = True
    while changed:
        changed = False
        for u, v, a in flights:
            for last in range(4):
                for run in range(k + 1):
                    d = best[u][last * (k + 1) + run]
                    length = run + 1 if a == last else 1
                    if d < big and length <= k and d + 1 < best[v][a * (k + 1) + length]:
                        best[v][a * (k + 1) + length] = d + 1
                        changed = True
    answer = min(best[n])
    print(answer if answer < big else -1)


main()
