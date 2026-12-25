import sys


def fewest_picks(count, k, m):
    # count[i] blankets of colour i. Return the smallest safe number of blankets, or -1.
    worst = 0
    extra = []
    ready = 0
    for i, a in enumerate(count):
        worst += min(a, k - 1)  # viz: colour
        extra.append(a - min(a, k - 1))
        if a >= k:
            ready += 1
    if ready < m:
        return -1
    extra.sort(reverse=True)
    return (k - 1) * len(count) + sum(extra[:m - 1]) + 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(fewest_picks(data[3:], data[1], data[2]))


main()
