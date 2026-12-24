import sys


def walk(left, lo, hi):
    if left == 0:
        return 1
    return sum(walk(left - size, lo, hi) for size in range(lo, min(hi, left) + 1))


n, lo, hi = [int(x) for x in sys.stdin.read().split()]
print(walk(n, lo, hi) % 1000000007)
