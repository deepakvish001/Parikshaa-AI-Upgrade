import sys

# Plainly correct, for small n: Raju's rule done literally (look at every free slot, take the
# shortest, ties by the earlier start, repeat), and the maximum by trying every set of slots.
data = sys.stdin.read().split()
n = int(data[0])
slots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]


def overlap(a, b):
    return max(a[0], b[0]) < min(a[1], b[1])


chosen = []
used = [False] * n
while True:
    pick = -1
    for i in range(n):
        if used[i] or any(overlap(slots[i], c) for c in chosen):
            continue
        if pick == -1 or (slots[i][1] - slots[i][0], slots[i][0]) < (slots[pick][1] - slots[pick][0], slots[pick][0]):
            pick = i
    if pick == -1:
        break
    used[pick] = True
    chosen.append(slots[pick])
g = len(chosen)

best = 0
for mask in range(1 << n):
    sel = [slots[i] for i in range(n) if mask >> i & 1]
    if len(sel) > best and all(not overlap(sel[i], sel[j]) for i in range(len(sel)) for j in range(i)):
        best = len(sel)
print(g, best)
print("YES" if g == best else "NO")
