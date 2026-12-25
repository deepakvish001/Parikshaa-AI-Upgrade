import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = {}
    for i in range(m):
        u, v, g = data[2 + 3 * i:5 + 3 * i]
        out.setdefault(u, []).append((v, g))
    sys.setrecursionlimit(20000)
    found = [None, 0]

    def go(at, total, legs):
        if at == n:
            key = (total, -legs)
            if found[0] is None or key > found[0]:
                found[0], found[1] = key, 1
            elif key == found[0]:
                found[1] += 1
            return
        for v, g in out.get(at, []):
            go(v, total + g, legs + 1)

    go(1, 0, 0)
    if found[0] is None:
        print("NO")
    else:
        print(found[0][0], -found[0][1], found[1] % 1000000007)


main()
