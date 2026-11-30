import sys

MOD = 10**9 + 7


def spread_sum(a):
    n = len(a)
    # After sorting, the max of a subset is its item with the largest index, the min the smallest.
    a = sorted(a)  # viz: sort
    # pow2[j] = 2^j mod MOD, built by doubling (never 2^j itself: it would have thousands of digits).
    pow2 = [1] * n
    for j in range(1, n):
        pow2[j] = pow2[j - 1] * 2 % MOD
    total = 0
    for i in range(n):
        x = a[i]
        # x is the max of a subset when it is picked and every later item is skipped: the
        # i earlier items are free, so 2^i subsets. It is the min in 2^(n - 1 - i) subsets.
        up = pow2[i]
        down = pow2[n - 1 - i]
        total = (total + x * (up - down)) % MOD  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    sys.stdout.write(str(spread_sum(a)) + "\n")


main()
