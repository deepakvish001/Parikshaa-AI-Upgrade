import sys

# Plainly correct: for each request, walk the road from pole 1 and stop at the first pole that is
# tall enough.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    h = int(data[2 + n + k])
    ans = -1
    for i in range(n):
        if a[i] >= h:
            ans = i + 1
            break
    out.append(ans)
print("\n".join(map(str, out)))
