import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cables = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    best = {(1, 0): 0}
    changed = True
    while changed:
        changed = False
        for u, v, w, g in cables:
            for a, b in ((u, v), (v, u)):
                for (box, level), cost in list(best.items()):
                    if box != a:
                        continue
                    total = cost + max(0, g - level) + w
                    if total < best.get((b, g), 10**30):
                        best[(b, g)] = total
                        changed = True
    found = [cost for (box, level), cost in best.items() if box == n]
    print(min(found) if found else -1)


main()
