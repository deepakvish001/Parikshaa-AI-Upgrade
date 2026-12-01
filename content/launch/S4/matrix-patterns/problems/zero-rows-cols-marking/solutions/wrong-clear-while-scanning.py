import sys

# Mistake: clears the row and the column the moment it sees a 0, in the same scan. The new 0s it
# writes are then met later in the scan and treated like original 0s, so the clearing spreads.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
for i in range(n):
    for j in range(m):
        if a[i][j] == 0:
            for t in range(m):
                a[i][t] = 0
            for t in range(n):
                a[t][j] = 0
sys.stdout.write("\n".join(" ".join(map(str, r)) for r in a) + "\n")
