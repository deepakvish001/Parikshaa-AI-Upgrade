import sys

# Plainly correct: for every student, follow his own comic evening by evening until it is
# back in his hands, and count the evenings.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos]); pos += 1
    p = [0] + [int(x) for x in data[pos:pos + n]]; pos += n
    res = []
    for i in range(1, n + 1):
        holder, days = p[i], 1
        while holder != i:
            holder = p[holder]
            days += 1
        res.append(days)
    out.append(" ".join(map(str, res)))
print("\n".join(out))
