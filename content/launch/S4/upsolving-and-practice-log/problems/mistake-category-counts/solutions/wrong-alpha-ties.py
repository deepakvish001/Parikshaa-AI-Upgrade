import sys

# Mistake (misread): breaks ties between equal counts in alphabetical order of the names, not in the
# fixed order given in the statement. "algorithm" then comes before "edge-case" and "misread".
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
best_day, latest = 0, ""
for k in range(n):
    day = int(data[1 + 3 * k])
    cat = data[3 + 3 * k].decode()
    if day >= best_day:
        best_day, latest = day, cat
    cnt[cat] = cnt.get(cat, 0) + 1
out = [f"{c} {cnt[c]}" for c in sorted(cnt, key=lambda c: (-cnt[c], c))]
out.append(latest)
sys.stdout.write("\n".join(out) + "\n")
