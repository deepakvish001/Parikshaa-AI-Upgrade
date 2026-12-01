import sys

# Bug: builds pre[i] = runs[0] + ... + runs[i] (size n) and then uses the 1-based recipe
# pre[r] - pre[l - 1]. For l = 0 that reads pre[-1], which Python quietly takes as the LAST
# element (the total of all overs), so every range that starts at over 0 is wrong.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
runs = [int(x) for x in data[2:2 + n]]
pre = [0] * n
pre[0] = runs[0]
for i in range(1, n):
    pre[i] = pre[i - 1] + runs[i]
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(pre[r] - pre[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
