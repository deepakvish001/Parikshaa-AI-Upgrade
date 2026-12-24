import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = data[3 + 2 * i], data[4 + 2 * i]
        near[u].append(v)
        near[v].append(u)
    out = []
    for j in range(q):
        r, t = data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]
        if t > 4 * n + 4:
            t = 4 * n + 4 + t % 2
        rooms = {1}
        for _ in range(t):
            rooms = {v for u in rooms for v in near[u]}
        out.append("Y" if r in rooms else "N")
    print("".join(out))


main()
