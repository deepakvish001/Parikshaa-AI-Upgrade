import sys

# Bug: uses only 1 level of prefix sums and prints c[l] + ... + c[r], the change in stock over
# the days, instead of the sum of the stock levels S[l] + ... + S[r].
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [0] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + int(data[1 + i])
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(pre[r] - pre[l - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
