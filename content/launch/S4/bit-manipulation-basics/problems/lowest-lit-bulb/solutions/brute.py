import sys

# Plainly correct: walk up from bulb 0 and stop at the first bulb whose bit is 1.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    i = 0
    while (x >> i) & 1 == 0:
        i += 1
    out.append(f"{1 << i} {i}")
print("\n".join(out))
