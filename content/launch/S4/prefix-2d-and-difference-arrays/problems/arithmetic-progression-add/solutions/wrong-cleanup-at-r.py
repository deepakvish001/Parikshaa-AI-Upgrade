import sys

# Bug: puts the clean-up 1 seat too early, at r and r + 1 instead of r + 1 and r + 2. Seat r
# then loses its laddoos (it gets 0 instead of r - l + 1), and seat r + 1 gets a wrong amount.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
e = [0] * (n + 3)
pos = 2
for _ in range(m):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    length = r - l + 1
    e[l] += 1
    e[r] -= length + 1
    e[r + 1] += length
a = []
slope = 0
run = 0
for j in range(1, n + 1):
    slope += e[j]
    run += slope
    a.append(run)
sys.stdout.write(" ".join(map(str, a)) + "\n")
