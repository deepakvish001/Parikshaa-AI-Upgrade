import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    p = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    for _ in range(q):
        s, x, y = data[at:at + 3]
        at += 3
        p[s - 1], c[s - 1] = x, y
        waiting = lost = 0
        for i in range(n):
            own = min(p[i], c[i])
            first = min(waiting, c[i] - own)
            lost += waiting - first
            waiting = p[i] - own
        print(lost + waiting)


main()
