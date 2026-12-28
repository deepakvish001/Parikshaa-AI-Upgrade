import sys
from itertools import product


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        at += 2
        base = data[at:at + n]
        at += n
        diff = []
        for j in range(m):
            diff.append([data[at + i] - base[i] for i in range(n)])
            at += n
        real = [sum(d) for d in diff]
        own, full, step = [0] * m, [0] * m, [0] * m
        largest = 0
        for signs in product((1, -1), repeat=n):
            total = [sum(s * v for s, v in zip(signs, d)) for d in diff]
            largest += max(total)
            for j in range(m):
                own[j] += total[j] >= real[j]
                full[j] += max(total) >= real[j]
                step[j] += max(total[k] for k in range(m) if real[k] <= real[j]) >= real[j]
        final = [max(step[k] for k in range(m) if real[k] >= real[j]) for j in range(m)]
        print("%.6f %.6f" % (largest / 2 ** n / n, max(real) / n))
        for row in (own, full, final):
            print(" ".join(map(str, row)))


main()
