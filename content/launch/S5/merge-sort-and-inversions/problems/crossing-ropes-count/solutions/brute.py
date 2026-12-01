import sys

# Brute force: after every swap, count the crossing pairs again with two loops. O(n^2) per query.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]


def crossings():
    return sum(1 for i in range(n) for j in range(i + 1, n) if p[i] > p[j])


out = [str(crossings())]
pos = 2 + n
for _ in range(q):
    x, y = int(data[pos]) - 1, int(data[pos + 1]) - 1
    pos += 2
    p[x], p[y] = p[y], p[x]
    out.append(str(crossings()))
print("\n".join(out))
