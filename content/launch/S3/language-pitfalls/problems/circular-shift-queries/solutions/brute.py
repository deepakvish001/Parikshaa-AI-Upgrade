import sys

# Plain and slow: really move every value on each scroll, then read panel p directly.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
res = []
for _ in range(q):
    t = data[pos]
    if t == "1":
        k = int(data[pos + 1]) % n
        pos += 2
        # the value on panel i moves to panel i + k, so the new panel i shows old panel i - k
        a = [a[(i - k) % n] for i in range(n)]
    elif t == "2":
        a[int(data[pos + 1]) - 1] = int(data[pos + 2])
        pos += 3
    else:
        res.append(str(a[int(data[pos + 1]) - 1]))
        pos += 2
print("\n".join(res))
