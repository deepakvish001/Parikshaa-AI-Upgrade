import sys

# Slow: keeps the closed stretches in a sorted list, but every C or O builds a whole new
# list by walking all stretches. Correct, but O(q) per operation: about 2 * 10^8 steps of
# Python for 2 * 10^4 operations when the list stays long.
data = sys.stdin.buffer.read().split()
q = int(data[0])
pos = 1
blocks = []
out = []
for _ in range(q):
    kind = data[pos].decode()
    if kind == "Q":
        p = int(data[pos + 1])
        pos += 2
        ans = "-1"
        for a, b in blocks:
            if a <= p < b:
                ans = f"{a} {b}"
                break
        out.append(ans)
        continue
    l, r = int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    nb = []
    if kind == "C":
        placed = False
        for a, b in blocks:
            if b < l:
                nb.append((a, b))
            elif a > r:
                if not placed:
                    nb.append((l, r))
                    placed = True
                nb.append((a, b))
            else:
                l, r = min(l, a), max(r, b)
        if not placed:
            nb.append((l, r))
    else:
        for a, b in blocks:
            if b <= l or a >= r:
                nb.append((a, b))
            else:
                if a < l:
                    nb.append((a, l))
                if b > r:
                    nb.append((r, b))
    blocks = nb
    out.append(f"{len(blocks)} {sum(b - a for a, b in blocks)}")
sys.stdout.write("\n".join(out) + "\n")
