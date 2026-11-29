import sys

# Plainly correct and slow: the cards are kept as a plain list of (card number, value, next),
# and every step searches the whole list for the card with the wanted number. O(n) per step.
data = sys.stdin.read().split()
n, h = int(data[0]), int(data[1])
cards = [(i, int(data[2 * i]), int(data[2 * i + 1])) for i in range(1, n + 1)]
out = []
want = h
while want != 0:
    for number, value, nxt in cards:
        if number == want:
            out.append(value)
            want = nxt
            break
print(" ".join(map(str, out)))
