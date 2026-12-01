import sys

# Plainly correct: for each minute, look at every booking and check whether it holds that minute.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
s = [int(v) for v in data[2:2 + 2 * n:2]]
d = [int(v) for v in data[3:3 + 2 * n:2]]
out = []
for j in range(q):
    t = int(data[2 + 2 * n + j])
    ans = 0
    for i in range(n):
        if s[i] <= t < s[i] + d[i]:
            ans = i + 1
    out.append(ans)
print("\n".join(map(str, out)))
