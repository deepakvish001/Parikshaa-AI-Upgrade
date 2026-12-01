import sys

# Mistake: treats the page like "cancel touching pairs": a new line strikes off only the line just
# above it, when the two add up to 0. Longer runs such as 50 30 -80 are never struck off.


def strike_off(a):
    kept = []
    strikes = 0
    for v in a:
        if kept and kept[-1] + v == 0:
            kept.pop()
            strikes += 1
        else:
            kept.append(v)
    return strikes, kept


data = sys.stdin.buffer.read().split()
n = int(data[0])
strikes, kept = strike_off([int(v) for v in data[1:1 + n]])
print(strikes, len(kept))
if kept:
    print(" ".join(map(str, kept)))
