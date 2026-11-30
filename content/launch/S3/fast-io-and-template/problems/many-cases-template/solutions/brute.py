import sys

# Plain and slow: for every garland look at every pair of positions i < j, and add j - i when
# the 2 flowers are of the same kind. A fresh garland starts from nothing, so nothing is reset.
data = sys.stdin.read().split()
t = int(data[0])
p = 1
res = []
for _ in range(t):
    n = int(data[p])
    c = [int(v) for v in data[p + 1:p + 1 + n]]
    p += 1 + n
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if c[i] == c[j]:
                total += j - i
    res.append(str(total))
print("\n".join(res))
