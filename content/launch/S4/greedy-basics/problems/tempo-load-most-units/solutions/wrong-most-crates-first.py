import sys

# Wrong greedy: "fill the tempo with the kind that has the most crates", so it sorts the kinds
# by the number of crates. Many light crates take the slots that heavier crates should get.
data = sys.stdin.buffer.read().split()
m, cap = int(data[0]), int(data[1])
kinds = sorted(((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)), reverse=True)
left, total = cap, 0
for c, u in kinds:
    take = min(c, left)
    total += take * u
    left -= take
print(total)
