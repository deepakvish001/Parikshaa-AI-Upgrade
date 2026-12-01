import sys

# Mistake: applies the mask with OR. OR turns every bit of the block on, it does not flip it, so a block bit
# that was already 1 stays 1 instead of turning off.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    x, l, r = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    mask = ((1 << (r - l + 1)) - 1) << l
    out.append(str(x | mask))
print("\n".join(out))
