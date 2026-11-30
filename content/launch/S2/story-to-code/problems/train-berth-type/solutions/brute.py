import sys

# Brute force: write out the whole coach, berth 1 to 72, as a list of (type, facing),
# block by block, and then look each question up.
pattern = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"]
coach = [None] * 73
for block in range(9):
    first = 8 * block + 1
    for p in range(8):
        b = first + p
        if p < 3:
            f = b + 3
        elif p < 6:
            f = b - 3
        elif p == 6:
            f = b + 1
        else:
            f = b - 1
        coach[b] = (pattern[p], f)
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    t, f = coach[int(data[1 + i])]
    out.append(f"{t} {f}")
print("\n".join(out))
