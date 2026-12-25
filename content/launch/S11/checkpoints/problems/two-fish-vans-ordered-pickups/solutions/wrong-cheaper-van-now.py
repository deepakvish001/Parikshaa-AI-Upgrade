import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b, p, q = data[:5]
    total = 0
    for x in data[5:]:
        if p * abs(x - a) <= q * abs(x - b):
            total += p * abs(x - a)
            a = x
        else:
            total += q * abs(x - b)
            b = x
    print(total)


main()
