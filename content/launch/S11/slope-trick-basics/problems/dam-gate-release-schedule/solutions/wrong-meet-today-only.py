import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, held = data[0], data[1]
    r, d, c, p, q = (data[2 + k * n : 2 + (k + 1) * n] for k in range(5))
    cost = 0
    for i in range(n):
        total = held + r[i]
        w = max(min(d[i], total), total - c[i])
        cost += q[i] * (d[i] - w) if w < d[i] else p[i] * (w - d[i])
        held = total - w
    print(cost)


main()
