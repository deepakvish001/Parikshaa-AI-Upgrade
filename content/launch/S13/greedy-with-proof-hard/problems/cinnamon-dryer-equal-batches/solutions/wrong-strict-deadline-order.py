import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p = data[0], data[1]
    batches = sorted((data[3 + 2 * i], data[2 + 2 * i]) for i in range(n))
    now = worst = 0
    for d, r in batches:
        now = max(now, r) + p
        worst = max(worst, now - d)
    print(worst)


main()
