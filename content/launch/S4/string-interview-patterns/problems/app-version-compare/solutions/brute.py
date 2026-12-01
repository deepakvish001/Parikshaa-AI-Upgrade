import sys

# Plainly correct: turn every part into an exact integer (Python integers have no limit), make the
# 2 lists the same length with 0s, and compare the lists.
tokens = sys.stdin.read().split()
q = int(tokens[0])
out = []
for t in range(q):
    a, b = tokens[1 + 2 * t], tokens[2 + 2 * t]
    va = [int(p.lstrip("0") or "0") for p in a.split(".")]
    vb = [int(p.lstrip("0") or "0") for p in b.split(".")]
    n = max(len(va), len(vb))
    va += [0] * (n - len(va))
    vb += [0] * (n - len(vb))
    out.append("<" if va < vb else (">" if va > vb else "="))
print("\n".join(out))
