import sys

# Brute force: sort every window and take the ((k + 1) // 2)-th smallest value.
# O(n * k log k): correct, but far too slow for long windows.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    meds = []
    for s in range(n - k + 1):
        w = sorted(a[s:s + k])
        meds.append(w[(k + 1) // 2 - 1])
    lines.append(" ".join(map(str, meds)))
print("\n".join(lines))
