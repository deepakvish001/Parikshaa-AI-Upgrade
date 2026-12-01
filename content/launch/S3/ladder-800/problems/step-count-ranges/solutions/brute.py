import sys

# Plainly correct. Short ranges: walk day by day from l to r, both included;
# day d uses plan value a[(d - 1) % 7]. Long ranges: for each weekday j, count the days
# d = j + 1, j + 8, j + 15, ... that lie in [l, r] and add a[j] that many times.
data = sys.stdin.read().split()
a = [int(x) for x in data[:7]]
q = int(data[7])
lines = []
for qi in range(q):
    l, r = int(data[8 + 2 * qi]), int(data[9 + 2 * qi])
    total = 0
    if r - l <= 2000:
        for d in range(l, r + 1):
            total += a[(d - 1) % 7]
    else:
        for j in range(7):
            first = j + 1
            if first < l:
                first += (l - first + 6) // 7 * 7
            if first <= r:
                total += a[j] * ((r - first) // 7 + 1)
    lines.append(str(total))
print("\n".join(lines))
