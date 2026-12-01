import sys

# Plainly correct: for each asked number, walk the sheet from the start and stop when it is found.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for j in range(q):
    x = int(data[2 + n + j])
    ans = -1
    for i in range(n):
        if a[i] == x:
            ans = i + 1
            break
    out.append(ans)
print("\n".join(map(str, out)))
