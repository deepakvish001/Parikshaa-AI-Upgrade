import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[2 + 4 * i: 6 + 4 * i] for i in range(m)]
    best = {(1, 0, 0): 0}
    changed = True
    while changed:
        changed = False
        for u, v, w, t in roads:
            for last in (0, 1):
                for used in (0, 1):
                    d = best.get((u, last, used))
                    if d is None:
                        continue
                    both = 1 if (last and t) else 0
                    if both and used:
                        continue
                    key = (v, t, used + both)
                    if key not in best or d + w < best[key]:
                        best[key] = d + w
                        changed = True
    ends = [d for (v, _, _), d in best.items() if v == n]
    print(min(ends) if ends else -1)


main()
