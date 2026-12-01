import sys

# Brute force: for every code of the day, count it again over the whole day.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    best = a[0]
    for x in a:
        if a.count(x) > a.count(best) or (a.count(x) == a.count(best) and x < best):
            best = x
    out.append(str(best))
print("\n".join(out))
