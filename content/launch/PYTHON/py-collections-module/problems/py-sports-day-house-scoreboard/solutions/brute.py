import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
rows = []
for i in range(n):
    rows.append((data[2 + 3 * i], data[3 + 3 * i], int(data[4 + 3 * i])))
rest = data[2 + 3 * n:]
pairs = sorted(set((h, e) for h, e, p in rows))
lines = {}
for h, e in pairs:
    total = sum(p for a, b, p in rows if a == h and b == e)
    lines.setdefault(h, []).append(e + "=" + str(total))
board = [h + ": " + " ".join(lines[h]) for h in sorted(lines)] or ["no entries"]
print("\n".join(board))
memo = {}
for i in range(q):
    key = (rest[2 * i], rest[2 * i + 1])
    if key not in memo:
        memo[key] = sum(p for a, b, p in rows if (a, b) == key)
    print(memo[key])
print("\n".join(board))
