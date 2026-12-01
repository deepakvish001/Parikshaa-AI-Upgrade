import sys

# Plainly correct, no prefix arrays. A position: count how many times each letter has run in the
# first k steps (k // m full passes plus the first k % m letters) and add them up. The dock: walk
# the robot 1 step at a time. If the dock is ever reached at t = j * m + i, then along an axis
# where 1 pass moves the robot (|d| >= 1), j <= |dock| + m, so walking (max(|x|, |y|) + m + 1) * m
# steps is enough; with no shift at all, m steps are enough.
data = sys.stdin.read().split()
m, q = int(data[0]), int(data[1])
s = data[2]
move = {"U": (0, 1), "D": (0, -1), "R": (1, 0), "L": (-1, 0)}
out = []
for idx in range(q):
    k = int(data[3 + idx])
    full, r = divmod(k, m)
    x = y = 0
    for c in "UDRL":
        times = full * s.count(c) + s[:r].count(c)
        x += times * move[c][0]
        y += times * move[c][1]
    out.append(f"{x} {y}")
tx, ty = int(data[3 + q]), int(data[4 + q])
sx = sum(move[c][0] for c in s)
sy = sum(move[c][1] for c in s)
limit = m if sx == 0 and sy == 0 else (max(abs(tx), abs(ty)) + m + 1) * m
x = y = 0
answer = -1
for t in range(limit + 1):
    if x == tx and y == ty:
        answer = t
        break
    c = s[t % m]
    x += move[c][0]
    y += move[c][1]
out.append(str(answer))
print("\n".join(out))
