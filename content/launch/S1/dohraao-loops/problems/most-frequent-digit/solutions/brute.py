# Treats the ticket as text and lets str.count() count each digit character.
# No digit arithmetic at all, so it checks the % 10 and / 10 loop of the reference.
import sys

s = str(int(sys.stdin.read().split()[0]))
best = None
for ch in "0123456789":
    c = s.count(ch)
    if best is None or c > best[1]:
        best = (ch, c)
print(best[0], best[1])
