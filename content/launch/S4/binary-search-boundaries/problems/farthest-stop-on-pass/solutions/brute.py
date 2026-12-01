import sys

# Plainly correct: for each rider, walk from stop l and pay fare after fare while the card has enough.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
f = [0] + [int(x) for x in data[2:2 + n - 1]]
out = []
pos = 2 + n - 1
for _ in range(q):
    l, b = int(data[pos]), int(data[pos + 1])
    pos += 2
    r, spent = l, 0
    while r < n and spent + f[r] <= b:
        spent += f[r]
        r += 1
    out.append(r)
print("\n".join(map(str, out)))
