import sys

# Plainly correct: keep every booking so far. After each one, sort them all and sweep from left
# to right: a booking joins the current block when it starts at most 1 second after the block's
# end. O(n^2 log n), for the small tests only.
data = sys.stdin.read().split()
n = int(data[0])
seen = []
lines = []
for k in range(n):
    seen.append((int(data[1 + 2 * k]), int(data[2 + 2 * k])))
    blocks = 0
    total = 0
    cur_l = cur_r = None
    for l, r in sorted(seen):
        if cur_r is not None and l <= cur_r + 1:
            cur_r = max(cur_r, r)
        else:
            if cur_r is not None:
                blocks += 1
                total += cur_r - cur_l + 1
            cur_l, cur_r = l, r
    blocks += 1
    total += cur_r - cur_l + 1
    lines.append(f"{blocks} {total}")
print("\n".join(lines))
