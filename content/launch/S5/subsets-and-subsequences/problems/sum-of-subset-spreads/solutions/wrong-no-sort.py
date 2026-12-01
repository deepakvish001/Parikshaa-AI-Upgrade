import sys

MOD = 10**9 + 7


# Wrong: no sort. The count 2^i ("every earlier item is free") is only true when the earlier
# items are all smaller, so on unsorted prices the counts go to the wrong items.
def spread_sum(a):
    n = len(a)
    pow2 = [1] * n
    for j in range(1, n):
        pow2[j] = pow2[j - 1] * 2 % MOD
    total = 0
    for i in range(n):
        total = (total + a[i] * (pow2[i] - pow2[n - 1 - i])) % MOD
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
print(spread_sum([int(v) for v in data[1:1 + n]]))
