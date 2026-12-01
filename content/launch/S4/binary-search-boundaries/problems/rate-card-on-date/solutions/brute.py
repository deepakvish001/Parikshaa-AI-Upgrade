import sys

# Plainly correct: for each asked day, walk the whole list of changes and remember the rate of the
# last change on or before that day.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
d = [int(data[2 + 2 * i]) for i in range(n)]
r = [int(data[3 + 2 * i]) for i in range(n)]
out = []
for k in range(q):
    t = int(data[2 + 2 * n + k])
    ans = -1
    for i in range(n):
        if d[i] <= t:
            ans = r[i]
    out.append(ans)
print("\n".join(map(str, out)))
