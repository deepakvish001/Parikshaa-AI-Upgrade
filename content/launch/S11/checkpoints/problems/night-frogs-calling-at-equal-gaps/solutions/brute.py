import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]
    for k in range(q):
        l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
        where = {}
        for i in range(l - 1, r):
            where.setdefault(a[i], []).append(i)
        good = 0
        for p in where.values():
            if len({p[j + 1] - p[j] for j in range(len(p) - 1)}) <= 1:
                good += 1
        print(good)


main()
