import sys


def power_slopes(coef, xs):
    slopes = []
    for x in xs:
        total = 0.0
        for k in range(1, len(coef)):
            power = 1.0
            for _ in range(k - 1):
                power *= x
            total += k * coef[k] * power
        slopes.append(total)
    return slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        coef = [float(v) for v in data[at:at + n]]
        at += n
        xs = [float(v) for v in data[at:at + m]]
        at += m
        print(" ".join("%.6f" % v for v in power_slopes(coef, xs)))


main()
