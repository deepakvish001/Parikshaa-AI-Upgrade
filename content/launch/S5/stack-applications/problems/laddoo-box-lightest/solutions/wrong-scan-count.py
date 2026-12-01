import sys

# Wrong (too slow): correct answers, but "light" walks the whole pile every time.
# With 25000 boxes and 25000 "light" queries that is over 6 * 10^8 steps.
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
            continue
        m, c = pile[0], 0
        for w in pile:
            if w < m:
                m, c = w, 1
            elif w == m:
                c += 1
        out.append(f"{m} {c}")
print("\n".join(out))
