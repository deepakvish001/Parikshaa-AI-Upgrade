import sys

# Right rules, but keeps the roll numbers as text. Text compares letter by letter, so
# "100" comes before "99". Only a full tie between rolls of different lengths shows it.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    recs = []
    for i in range(n):
        r, x, y = data[pos], int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        recs.append((-(x + y), -min(x, y), r))
    recs.sort()
    out.append(" ".join(rec[2] for rec in recs))
sys.stdout.write("\n".join(out) + "\n")
