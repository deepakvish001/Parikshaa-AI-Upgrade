import sys


def fair_score(a):
    total = 0
    low = high = a[0]
    for i, x in enumerate(a):
        total += x  # viz: add
        low = min(low, x)
        high = max(high, x)
    return sum(x for x in a if x != low and x != high)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fair_score(data[1:]))


main()
