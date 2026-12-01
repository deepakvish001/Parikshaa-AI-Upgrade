import sys

# Plainly correct: number the seats by hand, 1 by 1, exactly as the statement says
# (left to right, and a new row after w seats), until both seats are found. Then the walk:
# every step changes the row or the seat place by 1 and nothing blocks the way, so the
# fewest steps is the row difference plus the place difference.


def place(s, w):
    row, col = 1, 1
    for _ in range(s - 1):
        col += 1
        if col > w:
            row, col = row + 1, 1
    return row, col


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w, a, b = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    if max(a, b) > 2 * 10 ** 6:
        sys.exit("brute: seat number too big")
    ra, ca = place(a, w)
    rb, cb = place(b, w)
    out.append(str(abs(ra - rb) + abs(ca - cb)))
print("\n".join(out))
