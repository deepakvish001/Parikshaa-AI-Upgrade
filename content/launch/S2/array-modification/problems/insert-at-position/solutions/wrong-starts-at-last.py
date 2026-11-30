import sys


# Wrong: starts the shift at the last old value, box size - 1, instead of the new free box
# size. The value in the last box is overwritten before it moves, and the free box stays 0.
def insert_at(a, size, p, x):
    pos = p - 1
    for i in range(size - 1, pos, -1):
        a[i] = a[i - 1]
    a[pos] = x


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]] + [0]
p, x = int(data[1 + n]), int(data[2 + n])
insert_at(a, n, p, x)
print(" ".join(map(str, a)))
