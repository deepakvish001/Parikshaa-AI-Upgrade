import sys

# Brute force: build real node objects with a next reference, then walk them.
# Same O(L) walk, but it shows the boxes-and-arrows picture directly.


class Card:
    def __init__(self, value):
        self.value = value
        self.next = None


data = sys.stdin.read().split()
n, s = int(data[0]), int(data[1])
cards = [None] + [Card(int(data[2 + i])) for i in range(n)]
for i in range(1, n + 1):
    j = int(data[1 + n + i])
    cards[i].next = cards[j] if j != 0 else None
out = []
cur = cards[s]
while cur is not None:
    out.append(str(cur.value))
    cur = cur.next
print(" ".join(out))
