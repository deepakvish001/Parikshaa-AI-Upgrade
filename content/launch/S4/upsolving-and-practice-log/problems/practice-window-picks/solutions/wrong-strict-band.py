import sys

# Mistake (edge case): uses r + 100 < rating < r + 200, so problems rated exactly r + 100 or
# exactly r + 200, both inside the band, are left out.
data = sys.stdin.buffer.read().split()
n, r, k = int(data[0]), int(data[1]), int(data[2])
picks = []
for j in range(n):
    pid, rating, solved = int(data[3 + 3 * j]), int(data[4 + 3 * j]), int(data[5 + 3 * j])
    if solved == 0 and r + 100 < rating < r + 200:
        picks.append((rating, pid))
picks.sort()
out = [f"{pid} {rating}" for rating, pid in picks[:k]]
sys.stdout.write("\n".join(out or ["none"]) + "\n")
