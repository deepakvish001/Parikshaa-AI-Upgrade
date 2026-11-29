import sys

# Wrong: also counts a student sitting right in front of another (same column, next row) as a pair,
# but only left-right neighbours in the same row count.
data = sys.stdin.buffer.read().decode().split()
r, c = int(data[0]), int(data[1])
hall = data[2:2 + r]
total = 0
best_row, best_pairs = 1, -1
for i in range(r):
    p = 0
    for j in range(c):
        if hall[i][j] == "S":
            if j + 1 < c and hall[i][j + 1] == "S":
                p += 1
            if i + 1 < r and hall[i + 1][j] == "S":
                p += 1
    total += p
    if p > best_pairs:
        best_pairs, best_row = p, i + 1
print(total, best_row)
