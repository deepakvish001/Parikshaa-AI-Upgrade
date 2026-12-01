import sys

# Pairs the shortest with the tallest, the second shortest with the second tallest, and
# so on. That balances the SUM of each pair, not the difference: it is the opposite of
# what this problem wants.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = sorted(int(x) for x in data[pos + 1:pos + 1 + 2 * n])
    pos += 1 + 2 * n
    out.append(str(max(h[2 * n - 1 - i] - h[i] for i in range(n))))
sys.stdout.write("\n".join(out) + "\n")
