import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:1 + n]]
    # Split every score into core * 2^a * 3^b, where the core has no factor 2 or 3.
    # A booster only changes a and b, never the core.
    two = [0] * n
    three = [0] * n
    core = 0
    for i in range(n):
        v = x[i]
        a = 0
        b = 0
        while v % 2 == 0:
            v //= 2
            a += 1
        while v % 3 == 0:
            v //= 3
            b += 1
        two[i] = a
        three[i] = b  # viz: strip
        if i == 0:
            core = v
        elif v != core:
            sys.stdout.write("-1\n")
            return
    # The cheapest common score raises every a to the largest a and every b to the largest b.
    big2 = max(two)
    big3 = max(three)
    runs = 0
    for i in range(n):
        runs += (big2 - two[i]) + (big3 - three[i])  # viz: runs
    sys.stdout.write(f"{runs}\n")


main()
