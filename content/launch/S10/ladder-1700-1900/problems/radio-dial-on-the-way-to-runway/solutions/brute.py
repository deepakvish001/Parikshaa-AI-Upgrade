import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, s, up, down = next(d), next(d), next(d), next(d), next(d)
    edges = [(next(d), next(d), next(d), next(d)) for _ in range(m)]
    best = {(1, s): 0}
    changed = True
    while changed:
        changed = False
        for u, v, t, f in edges:
            for a, b in ((u, v), (v, u)):
                for (at, dial), time in list(best.items()):
                    if at != a:
                        continue
                    turn = (f - dial) * up if f > dial else (dial - f) * down
                    total = time + turn + t
                    if total < best.get((b, f), total + 1):
                        best[(b, f)] = total
                        changed = True
    times = [time for (at, _), time in best.items() if at == n]
    print(min(times) if times else -1)


main()
