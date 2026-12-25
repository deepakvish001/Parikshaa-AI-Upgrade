import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(d), next(d), next(d)
    radar = [next(d) for _ in range(n)]
    links = [(next(d), next(d), next(d)) for _ in range(m)]
    ranges = sorted({0} | {w for _, _, w in links})
    for _ in range(q):
        u, v, k = next(d), next(d), next(d)
        answer = -1
        for r in ranges:
            seen = {u}
            changed = True
            while changed:
                changed = False
                for a, b, w in links:
                    if w <= r and (a in seen) != (b in seen):
                        seen |= {a, b}
                        changed = True
            if v in seen and sum(radar[x - 1] for x in seen) >= k:
                answer = r
                break
        print(answer)


main()
