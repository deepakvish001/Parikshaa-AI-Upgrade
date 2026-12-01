import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    a.sort()  # viz: sorted
    # l is the cheapest snack still in play, r the costliest. Each step settles one of them.
    l, r = 0, n - 1
    count = 0
    while l < r:
        if a[l] + a[r] <= x:
            # a[l] fits with a[r], so it fits with every price between l + 1 and r: r - l pairs.
            count += r - l  # viz: fit
            l += 1
        else:
            # a[r] is too costly even with the cheapest snack left, so it fits with nobody.
            r -= 1  # viz: drop
    sys.stdout.write(f"{count}\n")


main()
