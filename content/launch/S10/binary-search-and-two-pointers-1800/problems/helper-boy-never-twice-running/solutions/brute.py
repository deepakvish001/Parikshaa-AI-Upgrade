import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    lanes = [tuple(data[3 + 3 * j: 6 + 3 * j]) for j in range(m)]
    for x in sorted({0} | {h for _, _, h in lanes}):
        far = 10**9
        best = [[far, far] for _ in range(n + 1)]
        best[1][0] = 0
        changed = True
        while changed:
            changed = False
            for u, v, h in lanes:
                for p, q in ((u, v), (v, u)):
                    if h <= x:
                        value = min(best[p])
                        if value < best[q][0]:
                            best[q][0] = value
                            changed = True
                    if best[p][0] + 1 < best[q][1]:
                        best[q][1] = best[p][0] + 1
                        changed = True
        if min(best[n]) <= k:
            print(x)
            return
    print(-1)


main()
