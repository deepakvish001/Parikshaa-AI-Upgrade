import sys

# Plainly correct: for every question walk over days l..r, add the rain and count the
# wet days, then divide (0 when no day was wet). O(n * q), small tests only.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
out = []
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = 0
    days = 0
    for d in range(l, r + 1):
        total += a[d - 1]
        if a[d - 1] > 0:
            days += 1
    out.append(f"{total} {total // days if days else 0}")
print("\n".join(out))
