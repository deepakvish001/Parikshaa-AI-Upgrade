import sys


def best_earning(n, diesel, catch):
    harbour, sea = 0, -10**18
    for i in range(n):
        harbour, sea = max(harbour, sea), max(sea, harbour - diesel) + catch[i]  # viz: day
    return max(harbour, sea)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_earning(data[0], data[1], data[2:]))


main()
