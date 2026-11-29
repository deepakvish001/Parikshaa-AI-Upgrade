import sys

# Brute force: no power function. Follow the dish hour by hour and double the count each hour.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    cells, h = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    for hour in range(h):
        cells = cells * 2
    out.append(str(cells))
print("\n".join(out))
