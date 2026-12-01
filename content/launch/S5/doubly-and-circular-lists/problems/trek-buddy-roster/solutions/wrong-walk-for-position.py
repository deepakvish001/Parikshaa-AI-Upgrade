import sys

# Wrong (too slow): without a map from old node to copy, it finds where each buddy sits in
# the list by walking from the head, O(n) per card, about n * n / 2 steps in all.
data = sys.stdin.buffer.read().split()
n, head = int(data[0]), int(data[1])
val = [0] + [int(x) for x in data[2:2 + n]] + [0] * n
nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]] + [0] * n
bud = [0] + [int(x) for x in data[2 + 2 * n:2 + 3 * n]] + [0] * n


def place_of(target):
    p, k = head, 0
    while p != target:
        p = nxt[p]
        k += 1
    return k


p, k = head, 0
while p != 0:
    copy = n + 1 + k
    val[copy] = val[p]
    nxt[copy] = copy + 1 if nxt[p] != 0 else 0
    bud[copy] = n + 1 + place_of(bud[p]) if bud[p] != 0 else 0
    p = nxt[p]
    k += 1
q = int(data[2 + 3 * n])
pos = 3 + 3 * n
out = []
for _ in range(q):
    op, x = data[pos], int(data[pos + 1])
    if op in (b"val", b"bud", b"nxt"):
        out.append({b"val": val, b"bud": bud, b"nxt": nxt}[op][x])
        pos += 2
    else:
        (val if op == b"setval" else bud)[x] = int(data[pos + 2])
        pos += 3
print("\n".join(map(str, out)))
