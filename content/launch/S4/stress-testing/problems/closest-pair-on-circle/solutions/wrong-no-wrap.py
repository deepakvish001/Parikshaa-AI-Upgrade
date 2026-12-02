import sys

# Tempting: sort and take the smallest gap between neighbours, as on a straight road.
# It forgets that the track is a circle: the last lamp and the first lamp are also
# neighbours, across the gate, and that arc can be the shortest.
data = sys.stdin.buffer.read().split()
n, L = int(data[0]), int(data[1])
p = sorted(int(x) for x in data[2:2 + n])
ans = L
for i in range(1, n):
    ans = min(ans, p[i] - p[i - 1])
print(ans)
