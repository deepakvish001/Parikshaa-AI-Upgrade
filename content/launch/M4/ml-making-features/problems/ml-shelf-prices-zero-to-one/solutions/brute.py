import sys


def zero_to_one(prices):
    low = high = prices[0]
    for p in prices:
        if p < low:
            low = p
        if p > high:
            high = p
    out = []
    for p in prices:
        out.append(0.0 if high == low else (p - low) / (high - low))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        prices = [float(x) for x in data[at + 1:at + 1 + n]]
        at += 1 + n
        print(" ".join("%.6f" % v for v in zero_to_one(prices)))


main()
