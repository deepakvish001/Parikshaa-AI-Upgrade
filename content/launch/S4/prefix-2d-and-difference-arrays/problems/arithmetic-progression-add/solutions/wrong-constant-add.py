import sys

# Bug: uses a plain 1-level difference array, as if every seat of a round got the same number.
# It adds the 1 laddoo of seat l to the whole range (d[l] += 1, d[r + 1] -= 1), so it prints how
# many rounds passed each seat, not 1, 2, ..., length.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
d = [0] * (n + 2)
pos = 2
for _ in range(m):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    d[l] += 1
    d[r + 1] -= 1
a = []
run = 0
for j in range(1, n + 1):
    run += d[j]
    a.append(run)
sys.stdout.write(" ".join(map(str, a)) + "\n")
