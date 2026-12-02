import sys

# Mistake: reduces the exponent mod 1000000007, the same number as the base. Exponents repeat
# with period MOD - 1 (Fermat), not MOD, so the reduced exponent gives a different power.
data = sys.stdin.read().split()
q = int(data[0])
M = 1000000007
out = []
for i in range(q):
    a, b = int(data[1 + 2 * i]), data[2 + 2 * i]
    e = 0
    for ch in b:
        e = (e * 10 + ord(ch) - 48) % M
    out.append(str(pow(a, e, M)))
sys.stdout.write("\n".join(out) + "\n")
