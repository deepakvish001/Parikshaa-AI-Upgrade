import sys

# Brute force: for each row number r, collect the students whose position // k is r, and take the biggest.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
heights = [int(x) for x in data[2:2 + n]]
rows = (n + k - 1) // k
answer = []
for r in range(rows):
    members = []
    for i in range(n):
        if i // k == r:
            members.append(heights[i])
    answer.append(str(max(members)))
print(" ".join(answer))
