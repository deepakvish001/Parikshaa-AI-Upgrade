import sys


# Wrong: "swaps" without a third variable. a[left] = a[right] overwrites the old a[left]
# before it is saved, so both boxes end up with the value from the right side.
def reverse_shelf(a):
    left = 0
    right = len(a) - 1
    while left < right:
        a[left] = a[right]
        a[right] = a[left]
        left += 1
        right -= 1


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    reverse_shelf(a)
    out.append(" ".join(map(str, a)))
print("\n".join(out))
