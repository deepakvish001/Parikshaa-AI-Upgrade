import sys
from itertools import product

# Brute force: every choice of '', '+', '-' for each gap, in that order; build the text,
# reject numbers with a leading zero, and evaluate it.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s, T = data[1 + 2 * q], int(data[2 + 2 * q])
    found = []
    for ops in product(["", "+", "-"], repeat=len(s) - 1):
        expr = s[0] + "".join(o + c for o, c in zip(ops, s[1:]))
        numbers = expr.replace("-", "+").split("+")
        if any(len(x) > 1 and x[0] == "0" for x in numbers):
            continue
        if eval(expr) == T:
            found.append(expr)
    out.extend(found)
    out.append(str(len(found)))
print("\n".join(out))
