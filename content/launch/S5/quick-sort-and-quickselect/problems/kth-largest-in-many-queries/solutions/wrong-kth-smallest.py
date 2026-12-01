import random
import sys

# Wrong: selects index k - 1 of the sorted range, the k-th SMALLEST, instead of index len - k.
# It is right only when the k-th smallest and the k-th largest happen to be equal
# (for example k in the exact middle of an odd range, or a range of equal values).


def quickselect(b, idx):
    while True:
        v = b[random.randrange(len(b))]
        less = [x for x in b if x < v]
        equal = b.count(v)
        if idx < len(less):
            b = less
        elif idx < len(less) + equal:
            return v
        else:
            idx -= len(less) + equal
            b = [x for x in b if x > v]


data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
out = []
for _ in range(q):
    l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    out.append(str(quickselect(a[l - 1:r], k - 1)))
print("\n".join(out))
