import sys

# Plainly correct, from what the walk proves: it stops in the first row (from the top) that holds x,
# at the rightmost x of that row. So scan the rows from the top, and in the first row that has x,
# take its last x. If no row has x, the walk leaves the rack.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
q = int(data[2 + n * m])
out = []
for k in range(q):
    x = int(data[3 + n * m + k])
    ans = "NOT FOUND"
    for i in range(n):
        if x in a[i]:
            j = m - 1 - a[i][::-1].index(x)
            ans = f"{i + 1} {j + 1}"
            break
    out.append(ans)
print("\n".join(out))
