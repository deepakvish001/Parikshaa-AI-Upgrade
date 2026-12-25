import sys


def main():
    data = sys.stdin.read().split()
    for x in map(int, data[1:]):
        bits = [x >> p & 1 for p in range(30)]
        ups, downs = [], []
        for p in range(30):
            above = sum(bits[p + 1 :])
            left = sum(bits) - above
            high = x >> (p + 1) << (p + 1)
            if bits[p] == 0 and 0 <= left - 1 <= p:
                ups.append(high + 2 ** p + sum(2 ** i for i in range(left - 1)))
            if bits[p] == 1 and left <= p:
                downs.append(high + sum(2 ** i for i in range(p - left, p)))
        print(min(ups, default=-1), max(downs, default=-1))


main()
