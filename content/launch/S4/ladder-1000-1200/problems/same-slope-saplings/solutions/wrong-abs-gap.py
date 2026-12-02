import sys

# Mistake: counts a pair when the heights differ by the distance in either direction,
# |a[j] - a[i]| == j - i, so pairs that fall by 1 cm per place are counted too.
data = sys.stdin.buffer.read().split()
n = int(data[0])
up, down = {}, {}
ans = 0
for i in range(1, n + 1):
    h = int(data[i])
    ans += up.get(h - i, 0)
    up[h - i] = up.get(h - i, 0) + 1
    ans += down.get(h + i, 0)
    down[h + i] = down.get(h + i, 0) + 1
print(ans)
