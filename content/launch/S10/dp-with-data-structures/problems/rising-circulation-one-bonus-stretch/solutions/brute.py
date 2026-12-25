import sys


def main():
    from bisect import bisect_left
    data = list(map(int, sys.stdin.read().split()))
    n, d, a = data[0], data[1], data[2:]

    def lis(values):
        tails = []
        for v in values:
            at = bisect_left(tails, v)
            tails[at:at + 1] = [v]
        return len(tails)

    best = lis(a)
    for left in range(n):
        for right in range(left, n):
            changed = a[:left] + [v + d for v in a[left:right + 1]] + a[right + 1:]
            best = max(best, lis(changed))
    print(best)


main()
