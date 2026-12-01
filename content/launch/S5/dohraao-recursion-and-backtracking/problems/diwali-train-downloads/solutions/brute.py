import sys

# Brute force: look at all 2^n sets as bitmasks. The sums of a mask come from the
# mask without its lowest bit, so the whole table takes O(2^n) steps.
data = sys.stdin.read().split()
n, cap, need = int(data[0]), int(data[1]), int(data[2])
s = [int(x) for x in data[3:3 + n]]
f = [int(x) for x in data[3 + n:3 + 2 * n]]
size = [0] * (1 << n)
fun = [0] * (1 << n)
count = 1 if need <= 0 else 0  # the empty set
for mask in range(1, 1 << n):
    low = (mask & -mask).bit_length() - 1
    rest = mask & (mask - 1)
    size[mask] = size[rest] + s[low]
    fun[mask] = fun[rest] + f[low]
    if size[mask] <= cap and fun[mask] >= need:
        count += 1
print(count)
