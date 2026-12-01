import sys

# Plainly correct, no dictionary: walk the cans; a number is new if it does not appear
# earlier in the list (checked by looking back), and its count is found by scanning
# the whole list. Quadratic, so for long lists it sorts instead and recovers the order
# from the first position of each number.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    if n <= 2000:
        order = [a[i] for i in range(n) if a[i] not in a[:i]]
        counts = [sum(1 for y in a if y == x) for x in order]
    else:
        idx = sorted(range(n), key=lambda i: (a[i], i))
        groups = []
        for j, i in enumerate(idx):
            if j == 0 or a[i] != a[idx[j - 1]]:
                groups.append([i, a[i], 0])
            groups[-1][2] += 1
        groups.sort()
        order = [g[1] for g in groups]
        counts = [g[2] for g in groups]
    lines.append(str(len(order)))
    lines.append(" ".join(map(str, order)))
    lines.append(" ".join(map(str, counts)))
print("\n".join(lines))
