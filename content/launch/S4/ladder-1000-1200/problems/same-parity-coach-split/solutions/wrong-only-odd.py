import sys

# Mistake: only tries "every coach odd". For n = 10 and k = 3 the odd way fails (10 - 2 = 8 is
# even), so it prints NO, but 2 2 6 is a valid even split.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    left = n - (k - 1)
    if left >= 1 and left % 2 == 1:
        out.append("YES")
        out.append(" ".join(["1"] * (k - 1) + [str(left)]))
    else:
        out.append("NO")
print("\n".join(out))
