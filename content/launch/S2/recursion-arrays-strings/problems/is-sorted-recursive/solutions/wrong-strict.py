import sys

sys.setrecursionlimit(20000)


# Wrong: asks for a[i] < a[i + 1] (strictly increasing), so two equal neighbours
# count as "out of order" although the array is still non-decreasing.
def first_drop(a, i):
    if i + 1 >= len(a):
        return -1
    if a[i] >= a[i + 1]:
        return i
    return first_drop(a, i + 1)


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    d = first_drop(a, 0)
    out.append("SORTED" if d == -1 else str(d))
print("\n".join(out))
