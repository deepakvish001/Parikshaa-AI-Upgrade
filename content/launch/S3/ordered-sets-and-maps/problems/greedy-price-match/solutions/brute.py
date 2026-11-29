import sys

# Plainly correct: keep every card in a plain list. For each customer, look at every card
# left, take the largest one that is at most the budget, and remove that 1 card. O(n * m).
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
cards = [int(v) for v in data[2:2 + n]]
lines = []
for j in range(m):
    b = int(data[2 + n + j])
    fit = [v for v in cards if v <= b]
    if fit:
        best = max(fit)
        cards.remove(best)
        lines.append(str(best))
    else:
        lines.append("-1")
print("\n".join(lines))
