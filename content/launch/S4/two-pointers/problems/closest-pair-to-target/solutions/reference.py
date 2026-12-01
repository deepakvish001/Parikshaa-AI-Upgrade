import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]  # already sorted
    # Best so far: difference bd, sum bs, and the pair bx <= by. bd starts above any real difference.
    bd, bs, bx, by = 4 * 10**9, 0, 0, 0
    l, r = 0, n - 1
    while l < r:
        s = a[l] + a[r]  # viz: try
        d = abs(s - t)
        # Smaller difference wins; on a tie the smaller sum, then the smaller first weight.
        if d < bd or (d == bd and (s < bs or (s == bs and a[l] < bx))):
            bd, bs, bx, by = d, s, a[l], a[r]  # viz: better
        if s < t:
            l += 1  # too light: only a heavier left sack can help
        else:
            r -= 1  # too heavy (or exact): only a lighter right sack can help
    sys.stdout.write(f"{bd} {bx} {by}\n")


main()
