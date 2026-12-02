import sys

# Mistake: adds the cost of a group once from each of its 4 squares and forgets to divide by 4,
# so the answer is 4 times too large.
data = sys.stdin.buffer.read().split()
n = int(data[0])
g = [row.decode() for row in data[1:1 + n]]
total = 0
for i in range(n):
    for j in range(n):
        ones = (g[i][j] == "1") + (g[j][n - 1 - i] == "1") + \
            (g[n - 1 - i][n - 1 - j] == "1") + (g[n - 1 - j][i] == "1")
        total += min(ones, 4 - ones)
print(total)
