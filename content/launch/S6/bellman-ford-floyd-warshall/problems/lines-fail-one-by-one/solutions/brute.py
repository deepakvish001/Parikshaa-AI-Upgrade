import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    lines = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    failed = data[3 + 3 * m:]
    down = set()
    for e in failed:
        down.add(e - 1)
        cut = total = 0
        for s in range(1, n + 1):
            best = {s: 0}
            changed = True
            while changed:
                changed = False
                for i, (u, v, w) in enumerate(lines):
                    if i in down:
                        continue
                    for x, y in ((u, v), (v, u)):
                        if x in best and (y not in best or best[x] + w < best[y]):
                            best[y] = best[x] + w
                            changed = True
            for t in range(s + 1, n + 1):
                if t in best:
                    total += best[t]
                else:
                    cut += 1
        print(cut, total)


main()
