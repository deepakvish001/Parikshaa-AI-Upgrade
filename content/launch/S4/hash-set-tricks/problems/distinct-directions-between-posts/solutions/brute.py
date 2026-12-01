import sys

# Plainly correct, with no gcd and no key: keep 1 sample vector per direction found so far, and
# call a new pair's vector new only when it is parallel (cross product 0) to none of them.
data = sys.stdin.read().split()
n = int(data[0])
p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
dirs = []
for i in range(n):
    for j in range(i + 1, n):
        dx, dy = p[j][0] - p[i][0], p[j][1] - p[i][1]
        if dx == 0 and dy == 0:
            continue
        if all(dx * ey - dy * ex != 0 for ex, ey in dirs):
            dirs.append((dx, dy))
print(len(dirs))
