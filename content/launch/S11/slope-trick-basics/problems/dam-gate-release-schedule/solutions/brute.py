import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s = data[0], data[1]
    r, d, c, p, q = (data[2 + k * n : 2 + (k + 1) * n] for k in range(5))
    table = {s: 0}
    for i in range(n):
        after = {}
        for held, cost in table.items():
            total = held + r[i]
            for left in range(min(total, c[i]) + 1):
                w = total - left
                value = cost + (q[i] * (d[i] - w) if w < d[i] else p[i] * (w - d[i]))
                if left not in after or value < after[left]:
                    after[left] = value
        table = after
    print(min(table.values()))


main()
