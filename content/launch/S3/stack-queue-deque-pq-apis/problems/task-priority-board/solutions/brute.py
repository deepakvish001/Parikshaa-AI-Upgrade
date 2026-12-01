import sys

# Plainly correct: keep the waiting tasks in a list, and for each next scan the whole list
# for the task that must go first. O(q^2), fine for the small tests.
data = sys.stdin.read().split()
q = int(data[0])
waiting = []
lines = []
pos = 1
for k in range(q):
    if data[pos] == "add":
        waiting.append((data[pos + 1], int(data[pos + 2]), int(data[pos + 3])))
        pos += 4
        continue
    pos += 1
    if not waiting:
        lines.append("IDLE")
        continue
    best = 0
    for i, (name, p, t) in enumerate(waiting):
        bn, bp, bt = waiting[best]
        if p > bp or (p == bp and (t < bt or (t == bt and name < bn))):
            best = i
    lines.append(waiting.pop(best)[0])
print("\n".join(lines))
