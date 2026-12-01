import sys

# Plainly correct: shift x right until nothing is left; the number of shifts is the number of bits.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    w = 0
    while (x >> w) > 0:
        w += 1
    out.append(f"{w - 1} {w}")
print("\n".join(out))
