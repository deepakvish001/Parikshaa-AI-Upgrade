import sys

# Mistake: builds the submasks from the positions of the set bits, counting t = 0, 1, 2, ...
# and spreading the bits of t over those positions. Every submask appears once, but in
# increasing order (0 first), while the statement asks for decreasing order.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for k in range(q):
    m = int(data[1 + k])
    pos = [b for b in range(20) if (m >> b) & 1]
    subs = []
    for t in range(1 << len(pos)):
        s = 0
        for j, b in enumerate(pos):
            if (t >> j) & 1:
                s |= 1 << b
        subs.append(s)
    out.append(str(len(subs)))
    out.append(" ".join(map(str, subs)))
sys.stdout.write("\n".join(out) + "\n")
