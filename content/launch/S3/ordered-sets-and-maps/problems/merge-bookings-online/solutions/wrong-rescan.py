import sys

# Right answers, too slow: keeps the blocks in a plain list and, for every booking, walks over
# all of them. Blocks that join the booking are merged into it, the others are copied to a new
# list. Blocks never join each other, so 1 pass finds every block that joins this booking.
# With n bookings that never join there are up to n blocks, so the work is about
# n^2 / 2 = 8 * 10^8 block visits for n = 4 * 10^4.
data = sys.stdin.buffer.read().split()
n = int(data[0])
blocks = []
total = 0
out = []
for t in range(n):
    l = int(data[1 + 2 * t])
    r = int(data[2 + 2 * t])
    keep = []
    for s, f in blocks:
        if s <= r + 1 and f >= l - 1:
            l = min(l, s)
            r = max(r, f)
            total -= f - s + 1
        else:
            keep.append((s, f))
    keep.append((l, r))
    blocks = keep
    total += r - l + 1
    out.append(f"{len(blocks)} {total}")
sys.stdout.write("\n".join(out) + "\n")
