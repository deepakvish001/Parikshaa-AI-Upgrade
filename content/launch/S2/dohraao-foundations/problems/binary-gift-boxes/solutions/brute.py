import sys

# Brute force: walk the levels one by one. Keep the list of different sizes of the current
# level, the boxes that still split, and a list of every size seen so far.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    n = int(data[k])
    seen = []
    level = [n]
    while level:
        nxt = []
        for s in level:
            if s not in seen:
                seen.append(s)
            if s > 1:
                for half in (s // 2, (s + 1) // 2):
                    if half not in nxt:
                        nxt.append(half)
        level = nxt
    out.append(str(len(seen)))
print("\n".join(out))
