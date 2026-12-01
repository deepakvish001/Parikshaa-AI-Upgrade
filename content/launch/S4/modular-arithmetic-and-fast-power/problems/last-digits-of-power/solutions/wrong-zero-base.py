import sys

# Mistake: a "shortcut" that says "if a ends in k zeros, the answer is all zeros". It forgets
# b = 0: then a^0 = 1 (also 0^0 = 1 here), so the answer is 0...01, not 0...00.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    a, b, k = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    m = 10 ** k
    if a % m == 0:
        out.append("0" * k)
        continue
    base, result, e = a % m, 1, b
    while e > 0:
        if e & 1:
            result = result * base % m
        base = base * base % m
        e >>= 1
    out.append(str(result).zfill(k))
sys.stdout.write("\n".join(out) + "\n")
