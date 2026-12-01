import sys

# Plainly correct: for each question, walk the whole book, note the first line with x and the last
# line with y, and count the lines between them.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = data[2:2 + n]
out = []
for k in range(q):
    x, y = data[2 + n + 2 * k], data[3 + n + 2 * k]
    first = -1
    last = -1
    for i in range(n):
        if a[i] == x and first == -1:
            first = i
        if a[i] == y:
            last = i
    out.append(last - first + 1 if first != -1 and last != -1 else 0)
print("\n".join(map(str, out)))
