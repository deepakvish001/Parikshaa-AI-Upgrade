import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    w = data[2:2 + n]
    rest = data[2 + n:]
    best = None
    for mask in range(1 << m):
        lean = [0] * n
        cost = 0
        for j in range(m):
            u, v, c = rest[3 * j:3 * j + 3]
            if mask >> j & 1:
                u, v = v, u
                cost += c
            lean[u - 1] += 1
            lean[v - 1] -= 1
        cost += sum(w[i] * lean[i] ** 2 for i in range(n))
        if best is None or cost < best:
            best = cost
    print(best)


main()
