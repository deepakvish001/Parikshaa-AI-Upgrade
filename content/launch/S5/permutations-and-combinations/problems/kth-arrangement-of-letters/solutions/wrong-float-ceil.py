# Wrong: finds the block with ceil(k / block) in floating point. A double keeps only about
# 16 digits, so one step past a border looks like the border itself.
from math import ceil, factorial


def kth(pool, k):
    if not pool:
        return ""
    block = factorial(len(pool) - 1)
    idx = max(0, min(ceil(k / block) - 1, len(pool) - 1))
    return pool[idx] + kth(pool[:idx] + pool[idx + 1:], k - idx * block)


for _ in range(int(input())):
    s, k = input().split()
    print(kth(sorted(s), int(k)))
