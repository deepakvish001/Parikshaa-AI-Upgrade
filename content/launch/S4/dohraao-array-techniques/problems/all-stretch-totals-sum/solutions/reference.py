import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Day i (0-based) is inside every stretch l..r with l <= i <= r: (i + 1) choices for l and
    # (n - i) choices for r, so it adds a[i] * (i + 1) * (n - i) to the grand total.
    total = 0
    for i in range(n):
        k = (i + 1) * (n - i)  # viz: count
        # Python's % always gives a value in 0..MOD - 1, even for a negative a[i].
        total = (total + a[i] % MOD * k) % MOD  # viz: add
    sys.stdout.write(f"{total}\n")


main()
