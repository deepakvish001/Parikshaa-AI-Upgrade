import sys

# Mistake: opposite-end pointers. l looks for an empty slot from the left, r for a box from the
# right, and they swap. All boxes end on the left, but the last box jumps over the others, so
# the order of the boxes is broken.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
l, r = 0, n - 1
lifted = 0
while l < r:
    if a[l] != 0:
        l += 1
    elif a[r] == 0:
        r -= 1
    else:
        a[l], a[r] = a[r], a[l]
        lifted += 1
        l += 1
        r -= 1
print(" ".join(map(str, a)))
print(lifted)
