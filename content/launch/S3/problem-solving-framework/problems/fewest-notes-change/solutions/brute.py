import sys

# Plainly correct, no greedy trusted: a DP over every amount from 0 to the largest asked.
# fewest[v] = the fewest pieces that pay v exactly, trying every note as the last piece.
# The breakdown is rebuilt by following, from v down, a note that keeps the count optimal;
# for this set of notes the optimal breakdown is unique, so any such note gives the same.
NOTES = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1]
data = sys.stdin.read().split()
q = int(data[0])
amounts = [int(x) for x in data[1:1 + q]]
top = max(amounts)
INF = float("inf")
fewest = [0] + [INF] * top
for v in range(1, top + 1):
    for d in NOTES:
        if d <= v and fewest[v - d] + 1 < fewest[v]:
            fewest[v] = fewest[v - d] + 1
lines = []
for a in amounts:
    counts = {d: 0 for d in NOTES}
    v = a
    while v > 0:
        for d in NOTES:
            if d <= v and fewest[v - d] == fewest[v] - 1:
                counts[d] += 1
                v -= d
                break
    lines.append(" ".join(map(str, [fewest[a]] + [counts[d] for d in NOTES])))
print("\n".join(lines))
