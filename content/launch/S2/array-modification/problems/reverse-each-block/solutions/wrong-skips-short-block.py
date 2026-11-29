import sys


def reverse_range(a, left, right):
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1


# Wrong: the loop only starts a block when a full block of k boxes fits, so a shorter
# last block (and the whole line when k > n) is left as it was.
def reverse_blocks(a, k):
    n = len(a)
    for start in range(0, n - k + 1, k):
        reverse_range(a, start, start + k - 1)


data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
reverse_blocks(a, k)
print(" ".join(map(str, a)))
