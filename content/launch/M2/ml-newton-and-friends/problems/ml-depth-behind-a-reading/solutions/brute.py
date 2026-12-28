import sys


def one(c, y, lo, hi, x, steps):
    def miss(at):
        return sum(k * at ** i for i, k in enumerate(c)) - y

    halvings = 0
    for _ in range(steps):
        e = miss(x)
        if abs(e) <= 1e-8:
            break
        if e * miss(lo) > 0:
            lo = x
        else:
            hi = x
        slope = sum(i * k * x ** (i - 1) for i, k in enumerate(c) if i)
        if slope != 0 and lo <= x - e / slope <= hi:
            x = x - e / slope
        else:
            x = (lo + hi) / 2
            halvings += 1
    return x, halvings


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lo, hi, x0 = map(float, data[at + 3:at + 6])
        at += 6
        c = [float(v) for v in data[at:at + m + 1]]
        at += m + 1
        done = [one(c, float(v), lo, hi, x0, steps) for v in data[at:at + n]]
        at += n
        print(" ".join("%.9f" % d[0] for d in done))
        print(" ".join(str(d[1]) for d in done))


main()
