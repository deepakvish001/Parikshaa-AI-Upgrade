import sys


def bending_bill(guess, target, limit):
    n = len(guess)
    total, slopes = 0.0, []
    for g, y, d in zip(guess, target, limit):
        e = g - y
        if e > d:
            total += d * e - d * d / 2
            slopes.append(d / n)
        elif e < -d:
            total += -d * e - d * d / 2
            slopes.append(-d / n)
        else:
            total += 0.5 * e * e
            slopes.append(e / n)
    return total / n, slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = []
        for _ in range(3):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        mean, slopes = bending_bill(*rows)
        print("%.8f" % mean)
        print(" ".join("%.8f" % v for v in slopes))


main()
