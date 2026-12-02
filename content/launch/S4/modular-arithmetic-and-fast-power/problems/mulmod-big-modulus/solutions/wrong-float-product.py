import sys

# Mistake: "a double goes up to 10^308, so the product cannot overflow". It does not overflow, but a
# double keeps only about 16 significant digits, so a * b near 10^36 is rounded and its remainder
# mod m is wrong. (The same happens with Number in JavaScript.)
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    a, b, m = float(data[1 + 3 * i]), float(data[2 + 3 * i]), float(data[3 + 3 * i])
    out.append(str(int((a * b) % m)))
sys.stdout.write("\n".join(out) + "\n")
