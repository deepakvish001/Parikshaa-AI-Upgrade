import sys


def no(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
n, p, deck = data[0], data[1], data[2:]
at = {card: i for i, card in enumerate(deck)}
falls = sum(at[v + 1] < at[v] for v in range(1, n))
# after k rounds two cards with equal spots are reversed k times, so the needed number of groups depends on k's parity
least = 0
while p**least < 1 + (falls if least % 2 == 0 else n - 1 - falls):
    least += 1
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
k = out[0]
if k < 0 or len(out) != 1 + k * n:
    no("the number of rounds does not match the spots that follow")
if k > least:
    no(f"{k} rounds, but {least} are enough")
for r in range(k):
    spots = out[1 + r * n:1 + r * n + n]
    if min(spots) < 1 or max(spots) > p:
        no(f"round {r + 1}: a spot is not from 1 to {p}")
    piles = [[] for _ in range(p + 1)]
    for card, s in zip(deck, spots):
        piles[s].append(card)
    deck = [card for pile in piles for card in reversed(pile)]
if deck != list(range(1, n + 1)):
    no("the deck is not in order after the last round")
if k < least:
    no(f"{k} rounds is below the proven minimum {least}")
