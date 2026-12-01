import sys

# Brute force: for each runner, check every other runner. The winner is the first runner
# whom nobody beats (more points, or equal points and less time).
data = sys.stdin.read().split()
n = int(data[0])
rows = [(data[1 + 3 * k], int(data[2 + 3 * k]), int(data[3 + 3 * k])) for k in range(n)]
for i in range(n):
    beaten = False
    for j in range(n):
        if rows[j][1] > rows[i][1] or (rows[j][1] == rows[i][1] and rows[j][2] < rows[i][2]):
            beaten = True
            break
    if not beaten:
        print(rows[i][0])
        break
