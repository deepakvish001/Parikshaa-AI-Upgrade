import sys

# Plainly correct: for each query add up the readings of days l..r one by one,
# then compare total with k * length (exact integers, no division).
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    total = 0
    for d in range(l, r + 1):
        total += a[d - 1]
    print("YES" if total >= k * (r - l + 1) else "NO")
