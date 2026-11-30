import sys

# Wrong: starts the best bowler as the first player, so when nobody takes a wicket it prints that player instead of NONE.
data = sys.stdin.buffer.read().decode().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    rows = []
    for _ in range(n):
        rows.append((data[pos], int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    bat = bowl = allr = rows[0]
    for r in rows[1:]:
        if r[1] > bat[1]:
            bat = r
        if r[2] > bowl[2]:
            bowl = r
        if r[1] + 20 * r[2] > allr[1] + 20 * allr[2]:
            allr = r
    out.append(f"{bat[0]} {bowl[0]} {allr[0]}")
print("\n".join(out))
