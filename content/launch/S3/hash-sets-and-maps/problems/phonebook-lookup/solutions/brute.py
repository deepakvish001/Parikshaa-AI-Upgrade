import sys

# Plainly correct, O(n * q), no map: for each query, walk all entries and remember the
# last one with that name.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
entries = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
out = []
for j in range(q):
    name = data[2 + 2 * n + j]
    ans = "NOT FOUND"
    for nm, num in entries:
        if nm == name:
            ans = num
    out.append(ans)
print("\n".join(out))
