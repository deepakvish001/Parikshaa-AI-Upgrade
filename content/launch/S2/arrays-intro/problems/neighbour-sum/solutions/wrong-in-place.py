import sys


# Wrong: writes each answer straight back into a. When house i reads its left neighbour,
# a[i - 1] already holds that house's new noise, not its own loudness.
def neighbour_sum(a):
    n = len(a)
    for i in range(n):
        left = 0
        if i > 0:
            left = a[i - 1]
        right = 0
        if i < n - 1:
            right = a[i + 1]
        a[i] = left + right
    return a


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, neighbour_sum(a))))
