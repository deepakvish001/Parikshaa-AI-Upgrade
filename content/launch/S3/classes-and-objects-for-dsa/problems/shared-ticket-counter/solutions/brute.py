import sys

# Plainly correct: keep the counts in a list and add them all up for every total.
# O(k) per total, fine for the small tests it runs on.
data = sys.stdin.read().split()
k, q = int(data[0]), int(data[1])
sold = [0] * (k + 1)
lines = []
pos = 2
for _ in range(q):
    op = data[pos]
    if op == "total":
        lines.append(str(sum(sold)))
        pos += 1
    else:
        i = int(data[pos + 1])
        pos += 2
        if op == "inc":
            sold[i] += 1
        else:
            lines.append(str(sold[i]))
print("\n".join(lines))
