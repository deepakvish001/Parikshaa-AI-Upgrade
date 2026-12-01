import sys

# Plainly correct: try j = 2, 3, ... in order, and for each j try i = 1, 2, ..., j - 1 in order.
# The first pair found has the smallest j, and the smallest i for that j.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
ans = "-1"
for j in range(2, n + 1):
    for i in range(1, j):
        if w[i - 1] + w[j - 1] == t:
            ans = f"{i} {j}"
            break
    if ans != "-1":
        break
print(ans)
