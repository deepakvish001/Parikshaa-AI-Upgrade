import sys

# Mistake: MOD is written as 1e9 + 7, which is a float. Every % then works in floating point,
# and a product of two remainders (about 10^18) has more digits than a double keeps exactly
# (about 16), so the low digits come out wrong.
MOD = 1e9 + 7
data = sys.stdin.buffer.read().split()
q = int(data[0])
v = 0
out = []
for i in range(q):
    op = data[1 + 2 * i].decode()
    x = int(data[2 + 2 * i])
    r = x % MOD
    if op == "+":
        v = (v + r) % MOD
    elif op == "-":
        v = (v - r + MOD) % MOD
    else:
        v = v * r % MOD
    out.append(str(int(v)))
sys.stdout.write("\n".join(out) + "\n")
