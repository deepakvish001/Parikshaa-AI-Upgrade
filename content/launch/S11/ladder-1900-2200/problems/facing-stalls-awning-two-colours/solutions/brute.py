import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p, q, m = data[0], data[1], data[2]
    nr = data[3:3 + p]
    nb = data[3 + p:3 + 2 * p]
    sr = data[3 + 2 * p:3 + 2 * p + q]
    sb = data[3 + 2 * p + q:3 + 2 * p + 2 * q]
    rest = data[3 + 2 * p + 2 * q:]
    best = None
    for mask in range(1 << (p + q)):
        total = 0
        for i in range(p):
            total += nb[i] if mask >> i & 1 else nr[i]
        for j in range(q):
            total += sb[j] if mask >> (p + j) & 1 else sr[j]
        for k in range(m):
            a, b, c = rest[3 * k], rest[3 * k + 1], rest[3 * k + 2]
            if (mask >> (a - 1) & 1) == (mask >> (p + b - 1) & 1):
                total += c
        if best is None or total < best:
            best = total
    print(best)


main()
