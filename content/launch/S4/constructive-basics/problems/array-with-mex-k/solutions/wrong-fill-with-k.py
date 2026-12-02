import sys

# Mistake: writes 0..k - 1 and then fills the other places with k itself. Now k is on the board,
# so the first free number becomes k + 1. For n = 4, k = 2 it prints 0 1 2 2, whose MEX is 3.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    if k > n:
        out.append("-1")
        continue
    arr = list(range(k)) + [k] * (n - k)
    out.append(" ".join(map(str, arr)))
sys.stdout.write("\n".join(out) + "\n")
