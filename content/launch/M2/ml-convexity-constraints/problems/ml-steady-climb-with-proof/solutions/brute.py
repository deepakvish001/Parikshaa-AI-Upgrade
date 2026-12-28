import sys


def fix_stairs(y, w, rise):
    n = len(y)
    x = []
    for i in range(n):
        best = None
        for a in range(i + 1):
            low = None
            for b in range(i, n):
                top = weight = 0.0
                for j in range(a, b + 1):
                    # the height step i would get if step j stayed where it is
                    shift = sum(rise[j:i]) if j <= i else -sum(rise[i:j])
                    top += w[j] * (y[j] + shift)
                    weight += w[j]
                if low is None or top / weight < low:
                    low = top / weight
            if best is None or low > best:
                best = low
        x.append(best)
    p = [0.0] * n
    for i in range(n - 1, 0, -1):
        p[i - 1] = p[i] + w[i] * (x[i] - y[i])
    return x, p[:n - 1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        y = [float(z) for z in data[at:at + n]]
        at += n
        w = [float(z) for z in data[at:at + n]]
        at += n
        rise = [float(z) for z in data[at:at + n - 1]]
        at += n - 1
        x, p = fix_stairs(y, w, rise)
        print(" ".join("%.9f" % z for z in x))
        print(" ".join("%.9f" % z for z in p) if n > 1 else "-")


main()
