import sys

# Plainly correct: keep the prices in a 0-based list and add jars l..r one by one for every
# question. O(n * q), fine for small tests.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
pos = 2 + n
lines = []
for _ in range(q):
    if data[pos] == "1":
        p = int(data[pos + 1])
        pos += 2
        lines.append(str(a[p - 1]))
    else:
        l, r = int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        total = 0
        for jar in range(l, r + 1):
            total += a[jar - 1]
        lines.append(str(total))
print("\n".join(lines))
