import sys

# Bug: divides the prefix products pre[r] // pre[l - 1] after taking them mod MOD. Remainders
# cannot be divided: once pre[r] has wrapped past MOD, the quotient is wrong.
MOD = 1000000007
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
pre = [1] * (n + 1)
for i in range(1, n + 1):
    pre[i] = pre[i - 1] * int(data[1 + i]) % MOD
out = []
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    out.append(pre[r] // pre[l - 1] % MOD)
sys.stdout.write("\n".join(map(str, out)) + "\n")
