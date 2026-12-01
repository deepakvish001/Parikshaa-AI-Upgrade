import sys

# Brute force: real objects and a dictionary from each old card object to its copy,
# exactly the "map" method; then answer the operations on a list of all 2n cards.
class Card:
    def __init__(self, v):
        self.v = v
        self.next = None
        self.buddy = None


data = sys.stdin.read().split()
n, head = int(data[0]), int(data[1])
vals = [int(x) for x in data[2:2 + n]]
nx = [int(x) for x in data[2 + n:2 + 2 * n]]
bd = [int(x) for x in data[2 + 2 * n:2 + 3 * n]]
cards = [None] + [Card(v) for v in vals]
for i in range(1, n + 1):
    cards[i].next = cards[nx[i - 1]] if nx[i - 1] else None
    cards[i].buddy = cards[bd[i - 1]] if bd[i - 1] else None
copy_of = {None: None}
order = []
c = cards[head]
while c is not None:
    copy_of[c] = Card(c.v)
    order.append(c)
    c = c.next
for c in order:
    copy_of[c].next = copy_of[c.next]
    copy_of[c].buddy = copy_of[c.buddy]
allc = cards + [copy_of[c] for c in order]
ident = {id(card): i for i, card in enumerate(allc) if card is not None}
q = int(data[2 + 3 * n])
pos = 3 + 3 * n
out = []
for _ in range(q):
    op, x = data[pos], int(data[pos + 1])
    if op in ("val", "bud", "nxt"):
        pos += 2
        card = allc[x]
        if op == "val":
            out.append(card.v)
        else:
            t = card.buddy if op == "bud" else card.next
            out.append(ident[id(t)] if t is not None else 0)
    else:
        y = int(data[pos + 2])
        pos += 3
        if op == "setval":
            allc[x].v = y
        else:
            allc[x].buddy = allc[y] if y else None
print("\n".join(map(str, out)))
