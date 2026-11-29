# Pays the way a cashier counts by hand: hand over one 500 note at a time while it fits, then 200s, then 100s.
import sys

a = int(sys.stdin.read().split()[0])
counts = []
for note in (500, 200, 100):
    c = 0
    while a >= note:
        a -= note
        c += 1
    counts.append(c)
print(counts[0], counts[1], counts[2], a)
