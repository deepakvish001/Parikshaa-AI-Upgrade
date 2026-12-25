import sys


def main():
    data = sys.stdin.read().split()
    d = int(data[0])
    y = [int(v) for v in data[1:]]
    p = 998244353

    def value(points, x):
        total = 0
        for i in points:
            top, bottom = 1, 1
            for j in points:
                if j != i:
                    top = top * (x - j) % p
                    bottom = bottom * (i - j) % p
            total = (total + y[i - 1] * top * pow(bottom, p - 2, p)) % p
        return total

    hours = list(range(1, d + 4))
    for skip in [0] + hours:
        rest = [h for h in hours if h != skip]
        base = rest[: d + 1]
        if all(value(base, h) == y[h - 1] for h in rest[d + 1 :]):
            if skip == 0:
                print(0, 0)
            else:
                print(skip, value(base, skip))
            return


main()
