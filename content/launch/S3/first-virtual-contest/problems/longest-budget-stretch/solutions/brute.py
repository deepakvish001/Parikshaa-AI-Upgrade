import sys

# Plainly correct: try every stretch a[l..r], add it up, and keep the longest length whose sum is
# at most B, with how many stretches have that length. O(n^2) per trip, for the small tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
res = []
for _ in range(t):
    n, B = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    best, cnt = 0, 0
    for l in range(n):
        s = 0
        for r in range(l, n):
            s += a[r]
            if s <= B:
                if r - l + 1 > best:
                    best, cnt = r - l + 1, 1
                elif r - l + 1 == best:
                    cnt += 1
    res.append(f"{best} {cnt}")
print("\n".join(res))
