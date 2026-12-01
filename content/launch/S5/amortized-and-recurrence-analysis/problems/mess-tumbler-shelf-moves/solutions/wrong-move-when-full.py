import sys


def total_moves(n, c, k):
    # Bug: moves the tumblers as soon as a shelf becomes full, even if no more tumblers come.
    if n < c:
        return 0
    m = (n - c) // k + 1
    return m * c + k * m * (m - 1) // 2


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, c, k = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    out.append(str(total_moves(n, c, k)))
print("\n".join(out))
