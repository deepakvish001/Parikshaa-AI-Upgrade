import sys

# Mistake: prints the number a^b mod 10^k as it is, so the leading zeros are lost
# ("1024" instead of "001024", "0" instead of "000").
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    a, b, k = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    m = 10 ** k
    base, result, e = a % m, 1 % m, b
    while e > 0:
        if e & 1:
            result = result * base % m
        base = base * base % m
        e >>= 1
    out.append(str(result))
sys.stdout.write("\n".join(out) + "\n")
