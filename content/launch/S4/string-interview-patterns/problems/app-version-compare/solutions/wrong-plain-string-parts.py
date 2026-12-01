import sys

# Compares the parts as plain strings. String order is not number order: "10" < "9" as strings,
# and "07" < "7" because of the leading zero.
tokens = sys.stdin.read().split()
q = int(tokens[0])
out = []
for t in range(q):
    pa, pb = tokens[1 + 2 * t].split("."), tokens[2 + 2 * t].split(".")
    n = max(len(pa), len(pb))
    pa += ["0"] * (n - len(pa))
    pb += ["0"] * (n - len(pb))
    out.append("<" if pa < pb else (">" if pa > pb else "="))
print("\n".join(out))
