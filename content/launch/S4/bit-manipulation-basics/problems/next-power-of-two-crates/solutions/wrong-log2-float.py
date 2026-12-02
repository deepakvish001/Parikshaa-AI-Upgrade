import math
import sys

# Mistake: uses floating-point log2. A float has 53 bits of precision, so x = 2^59 + 1 is
# rounded to 2^59 first, log2 gives exactly 59.0, and the program says YES. Near big powers
# of two, a float cannot tell x from its neighbours.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(q):
    x = int(data[1 + t])
    lg = math.log2(x)
    if lg == int(lg):
        out.append("YES")
    else:
        out.append(str(2 ** math.ceil(lg)))
sys.stdout.write("\n".join(out) + "\n")
