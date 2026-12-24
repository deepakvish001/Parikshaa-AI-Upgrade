import sys


def best_run(profit):
    low = -10**18
    plain, used, best = low, low, low
    for i, p in enumerate(profit):
        used = max(2 * p, plain + 2 * p, used + p)
        plain = max(p, plain + p)
        best = max(best, plain, used)  # viz: day
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_run(data[1:]))


main()
