import sys


def best_run(days, f):
    plain, shut, best = days[0], -10**9, max(0, days[0])
    for x in days[1:]:
        plain, shut = max(x, plain + x), max(shut + x, plain - f)
        best = max(best, plain, shut)  # viz: day
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_run(data[2:], data[1]))


main()
