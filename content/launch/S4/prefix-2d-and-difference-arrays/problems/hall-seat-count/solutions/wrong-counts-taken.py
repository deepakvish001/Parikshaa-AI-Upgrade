import sys

# Mistake: puts a 1 in the table for '#' instead of '.', so it counts the taken seats.
# Only a block with exactly as many free seats as taken ones comes out right.
data = sys.stdin.buffer.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
hall = [data[3 + i].decode() for i in range(n)]
P = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        seat = 1 if hall[i - 1][j - 1] == "#" else 0
        P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]
pos = 3 + n
out = []
for _ in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    out.append(P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1])
sys.stdout.write("\n".join(map(str, out)) + "\n")
