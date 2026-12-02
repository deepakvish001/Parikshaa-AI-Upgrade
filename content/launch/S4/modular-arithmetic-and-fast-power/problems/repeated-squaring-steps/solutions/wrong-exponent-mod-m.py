import sys

# Bug: reduces the power 2^k mod M instead of mod M - 1. Fermat says b^(M - 1) = 1, so the
# exponent repeats every M - 1, not every M. Right only while 2^k < M - 1 (k <= 29).
MOD = 1000000007
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    x, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    b = x % MOD
    e = pow(2, k, MOD)
    out.append(0 if b == 0 else pow(b, e, MOD))
sys.stdout.write("\n".join(map(str, out)) + "\n")
