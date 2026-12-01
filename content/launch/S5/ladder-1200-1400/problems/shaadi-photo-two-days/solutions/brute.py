import sys

# Tries every set of candidate days, smallest first. Some best plan uses only days of the form
# b or b - 1 (move any photo day right until it hits the end of a stay), so those are the candidates.
data = sys.stdin.read().split()
n = int(data[0])
stays = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
cand = sorted({d for a, b in stays for d in (b - 1, b)})
assert len(cand) <= 20
best = None
for mask in range(1 << len(cand)):
    c = bin(mask).count("1")
    if best is not None and c >= best:
        continue
    days = [cand[j] for j in range(len(cand)) if mask >> j & 1]
    if all(sum(1 for d in days if a <= d <= b) >= 2 for a, b in stays):
        best = c
print(best)
