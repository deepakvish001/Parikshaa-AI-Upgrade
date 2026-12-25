import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, r = next(d), next(d), next(d)
    plane = [next(d) for _ in range(n)]
    run = [next(d) for _ in range(r)]
    edges = [(next(d), next(d)) for _ in range(m)]
    best = None
    for x in range(1, n + 1):
        worst = 0
        for off in range(m):
            seen = set(run) | {x}
            changed = True
            while changed:
                changed = False
                for i, (u, v) in enumerate(edges):
                    if i != off and (u in seen) != (v in seen):
                        seen |= {u, v}
                        changed = True
            worst = max(worst, sum(plane[i - 1] for i in range(1, n + 1) if i not in seen))
        if best is None or worst < best[0]:
            best = (worst, x)
    print(*best)


main()
