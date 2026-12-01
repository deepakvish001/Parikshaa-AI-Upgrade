import sys

# Plainly correct: a plain list, top at index 0. insert(0, x) and pop(0) shift every card.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
deck = [int(t) for t in data[2:2 + n]]
lines = []
p = 2 + n
for _ in range(q):
    cmd = data[p]
    p += 1
    if cmd == "top":
        deck.insert(0, int(data[p]))
        p += 1
    elif cmd == "bottom":
        deck.append(int(data[p]))
        p += 1
    elif len(deck) == 0:
        lines.append("NONE")
    elif cmd == "draw-top":
        lines.append(str(deck.pop(0)))
    else:
        lines.append(str(deck.pop()))
lines.append(" ".join(map(str, deck)) if deck else "EMPTY")
print("\n".join(lines))
