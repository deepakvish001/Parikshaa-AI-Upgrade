import sys

# Mistake: counts every swap call, even a flag swapped with itself or 2 flags of the same colour.
# The statement counts only swaps that change the row, so the number is too large.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
low, mid, high = 0, 0, n - 1
swaps = 0
while mid <= high:
    if a[mid] == 0:
        a[low], a[mid] = a[mid], a[low]
        swaps += 1
        low += 1
        mid += 1
    elif a[mid] == 1:
        mid += 1
    else:
        a[mid], a[high] = a[high], a[mid]
        swaps += 1
        high -= 1
print(" ".join(map(str, a)))
print(swaps)
