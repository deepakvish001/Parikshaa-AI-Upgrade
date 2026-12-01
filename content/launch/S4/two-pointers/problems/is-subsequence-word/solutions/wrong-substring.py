import sys

# Mistake: checks whether p is a substring of s (letters next to each other). Painting over
# letters may leave gaps, so "gate" can be read from "ganeshtraders" although it is not a
# block of s.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    s, p = data[1 + 2 * k], data[2 + 2 * k]
    out.append("YES" if p in s else "NO")
print("\n".join(out))
