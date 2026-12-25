import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = [int(x) for x in data[2:2 + n]]
    w = [int(x) for x in data[2 + n:2 + 2 * n]]
    src = [0] * n
    at = 2 + 2 * n
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == 1:
            p = int(data[at])
            at += 1
            for i in range(l - 1, r):
                src[i] = p - 1
        else:
            total = 0
            for i in range(l - 1, r):
                total += w[i] * abs(pos[i] - pos[src[i]])
            print(total)


main()
