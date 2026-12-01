import sys

# Brute force: for every letter a..z, count it in the stock and in the poster with str.count,
# again for every poster.
lines = sys.stdin.read().split("\n")
stock = lines[0].strip()
t = int(lines[1])
out = []
for k in range(t):
    poster = lines[2 + k]
    extra = 0
    for c in "abcdefghijklmnopqrstuvwxyz":
        need = poster.count(c)
        have = stock.count(c)
        if need > have:
            extra += need - have
    out.append("YES" if extra == 0 else "NO " + str(extra))
print("\n".join(out))
