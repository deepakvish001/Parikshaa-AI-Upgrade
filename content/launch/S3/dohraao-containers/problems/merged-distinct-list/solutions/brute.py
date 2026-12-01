import sys

# Plainly correct: keep the different prices in a plain list, test every price with `in`
# (a walk over the list), and recompute the count, min and max from the list after each
# shop. Sort only at the end. Slow on big tests, fine for the small ones.
data = sys.stdin.read().split()
m = int(data[0])
pos = 1
kept = []
lines = []
for _ in range(m):
    c = int(data[pos])
    pos += 1
    for p in map(int, data[pos:pos + c]):
        if p not in kept:
            kept.append(p)
    pos += c
    lines.append(f"{len(kept)} {min(kept)} {max(kept)}")
lines.append(" ".join(map(str, sorted(kept))))
print("\n".join(lines))
