import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    lines = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    at = 3 + 3 * m
    for k in range(q):
        a, b = data[at + 2 * k], data[at + 2 * k + 1]
        best = {a: 0}
        changed = True
        while changed:
            changed = False
            for u, v, w in lines:
                for x, y in ((u, v), (v, u)):
                    if x in best and (y not in best or best[x] + w < best[y]):
                        best[y] = best[x] + w
                        changed = True
        print(best.get(b, -1))


main()
