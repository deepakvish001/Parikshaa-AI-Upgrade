import sys

rows = sys.stdin.read().split("\n")
n = int(rows[0])
totals = []
for i in range(1, n + 1):
    s = 0
    for word in rows[i].split()[1:]:
        s += int(word)
    totals.append(s)
print(" ".join(str(t) for t in totals))
print(sum(totals))
