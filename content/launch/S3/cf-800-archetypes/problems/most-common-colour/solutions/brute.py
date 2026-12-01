import sys

# Plainly correct: for every colour that appears, count how many kites already have it.
# Repainting to that colour costs n - count; keep the smallest cost and how many colours reach it.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    c = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    costs = {}
    for colour in c:
        costs[colour] = sum(1 for x in c if x != colour)
    best = min(costs.values())
    lines.append(f"{best} {sum(1 for v in costs.values() if v == best)}")
print("\n".join(lines))
