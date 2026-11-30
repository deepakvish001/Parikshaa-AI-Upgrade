import sys

# Plain and slow: for every query, compute the areas again and look at every field.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
W = [int(data[2 + 2 * i]) for i in range(n)]
H = [int(data[3 + 2 * i]) for i in range(n)]
p = 2 + 2 * n
res = []
for _ in range(q):
    if data[p] == "1":
        l, r = int(data[p + 1]), int(data[p + 2])
        p += 3
        total = 0
        for i in range(l - 1, r):
            total += W[i] * H[i]
        res.append(total)
    else:
        A = int(data[p + 1])
        p += 2
        cnt = 0
        for i in range(n):
            if W[i] * H[i] >= A:
                cnt += 1
        res.append(cnt)
print("\n".join(map(str, res)))
