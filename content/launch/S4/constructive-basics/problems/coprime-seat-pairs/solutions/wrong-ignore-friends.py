import sys

# Mistake: prints the plain answer 1 2, 3 4, ..., 2n-1 2n (neighbours are always coprime) and
# ignores the friends' request, so their team is missing unless it happens to be 2j - 1, 2j,
# and it never prints -1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n = int(data[1 + 3 * tc])
    for v in range(1, 2 * n + 1, 2):
        out.append(f"{v} {v + 1}")
sys.stdout.write("\n".join(out) + "\n")
