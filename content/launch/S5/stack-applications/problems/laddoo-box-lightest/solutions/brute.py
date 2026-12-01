import sys

# Brute force: keep only the weights; for "light", scan the whole pile. O(n) per query.
data = sys.stdin.read().split()
q = int(data[0])
pile = []
out = []
i = 1
for _ in range(q):
    cmd = data[i]
    i += 1
    if cmd == "add":
        pile.append(int(data[i]))
        i += 1
    elif cmd == "sell":
        out.append(str(pile.pop()) if pile else "EMPTY")
    else:
        if not pile:
            out.append("EMPTY")
        else:
            m = min(pile)
            out.append(f"{m} {pile.count(m)}")
print("\n".join(out))
