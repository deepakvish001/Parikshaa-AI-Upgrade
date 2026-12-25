import sys


def best_run(profit):
    best, pick = None, 0
    total, top = 0, -10**9
    for p in profit:
        if total <= 0:
            total, top = 0, -10**9
        total += p
        top = max(top, p)
        if best is None or total > best:
            best, pick = total, top
    return max(best, best + pick)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_run(data[1:]))


main()
