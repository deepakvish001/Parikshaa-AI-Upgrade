import sys

# Mistake: forgets the impossible case. For k > n it still prints 0, 1, ..., n - 1, whose MEX is n,
# not k. The answer there is -1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, k = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    m = min(k, n)
    arr = list(range(m)) + [m + 1] * (n - m)
    out.append(" ".join(map(str, arr)))
sys.stdout.write("\n".join(out) + "\n")
