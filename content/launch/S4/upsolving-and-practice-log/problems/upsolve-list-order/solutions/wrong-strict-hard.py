import sys

# Mistake (edge case): counts an unsolved problem as missed only when it is strictly easier than the
# hardest solved one (d < hard). A problem exactly as hard as your best is then treated as "next",
# and it pushes 1 of the real next 2 out of the list.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    d = [int(x) for x in data[pos + 1:pos + 1 + n]]
    s = data[pos + 1 + n]
    pos += n + 2
    hard = max([d[i] for i in range(n) if s[i] == "1"], default=-1)
    pick, above = [], 0
    for di, i in sorted((d[i], i) for i in range(n) if s[i] == "0"):
        if di < hard:
            pick.append(i)
        elif above < 2:
            pick.append(i)
            above += 1
    out.append(" ".join(chr(65 + i) for i in pick) if pick else "none")
print("\n".join(out))
