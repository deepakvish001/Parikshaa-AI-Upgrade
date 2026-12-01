import sys

# A second, plainly correct way: sort the times, skip the whole first group of equal
# times (the gold medal), and look at what is left.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    k = 0
    while k < n and a[k] == a[0]:
        k += 1
    rest = a[k:]
    out.append(str(rest[-1] - rest[0]) if rest else "-1")
print("\n".join(out))
