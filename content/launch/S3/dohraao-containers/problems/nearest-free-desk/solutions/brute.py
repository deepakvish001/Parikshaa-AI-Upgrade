import sys

# Plainly correct: keep a flag per desk and, for every near x, try every desk.
# min with the key (distance, desk) picks the nearest free desk and, on a tie, the smaller one.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
free = [False] + [ch == "." for ch in data[2]]
lines = []
for k in range(q):
    op, x = data[3 + 2 * k], int(data[4 + 2 * k])
    if op == "take":
        free[x] = False
    elif op == "free":
        free[x] = True
    else:
        cands = [d for d in range(1, n + 1) if free[d]]
        lines.append(str(min(cands, key=lambda d: (abs(d - x), d))) if cands else "NONE")
print("\n".join(lines))
