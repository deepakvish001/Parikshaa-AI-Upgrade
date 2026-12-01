import sys

# Mistake: tests "r == 1" on the raw r instead of on r % M. For r = M + 1 (or 2M + 1, ...), r - 1 is
# a multiple of M, its "inverse" by Fermat is 0, and the program prints 0 instead of n + 1.
M = 1000000007
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    r, n = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if r == 1:
        ans = (n + 1) % M
    else:
        pw = pow(r % M, n + 1, M)
        inv = pow((r - 1) % M, M - 2, M)
        ans = (pw - 1) % M * inv % M
    out.append(str(ans))
sys.stdout.write("\n".join(out) + "\n")
