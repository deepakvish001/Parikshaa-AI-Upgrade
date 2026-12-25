import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    up = [0, 0] + data[2:n + 1]
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[up[i]] += size[i]
    opened = set()
    at = n + 1
    for _ in range(q):
        t, v = data[at], data[at + 1]
        at += 2
        if t == 1:
            opened ^= {v}
            continue
        total = size[v]
        for h in opened:
            x = up[h]
            while x > v:
                x = up[x]
            if x == v:
                total -= size[h]
        print(max(total, 1))


main()
