import sys

# Plainly correct: write down every position (the start is position 0), and for each step k
# compare its position with every earlier one. The first k with a match is the answer.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
pos = [(0, 0)]
x, y = 0, 0
for c in s:
    if c == "U":
        y += 1
    elif c == "D":
        y -= 1
    elif c == "L":
        x -= 1
    else:
        x += 1
    pos.append((x, y))
ans = -1
for k in range(1, n + 1):
    if any(pos[j] == pos[k] for j in range(k)):
        ans = k
        break
print(ans)
