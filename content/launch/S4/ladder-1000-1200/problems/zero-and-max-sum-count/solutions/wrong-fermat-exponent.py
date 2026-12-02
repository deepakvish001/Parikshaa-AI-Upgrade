import sys

# Mistake: shrinks the exponent with k % (MOD - 1), a trick that is only safe when n is not a
# multiple of MOD. For n = MOD and k = MOD - 1 it computes 0^0 = 1, but the real answer is 0.
MOD = 1_000_000_007
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    out.append(str(pow(n % MOD, k % (MOD - 1), MOD)))
print("\n".join(out))
