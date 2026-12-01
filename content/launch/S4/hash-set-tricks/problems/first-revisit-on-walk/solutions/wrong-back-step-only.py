import sys

data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
opp = {"U": "D", "D": "U", "L": "R", "R": "L"}
# Mistake: thinks the robot can only stand on an old tile by stepping straight back,
# so it looks only for a letter followed by its opposite and misses every bigger loop.
ans = -1
for i in range(1, n):
    if s[i] == opp[s[i - 1]]:
        ans = i + 1
        break
print(ans)
