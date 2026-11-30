import sys

# Bug: runs plain Kadane on b[i] = (-1)^i * a[i] and on -b, and prints the larger, with no rule on
# where a block may start. A block of b that starts at an odd index is minus its real score,
# so this prints the largest |score|: for the single card -7 it prints 7.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
b = [a[i] if i % 2 == 0 else -a[i] for i in range(n)]


def kadane(arr):
    best = cur = arr[0]
    for x in arr[1:]:
        cur = x + max(cur, 0)
        best = max(best, cur)
    return best


print(max(kadane(b), kadane([-x for x in b])))
