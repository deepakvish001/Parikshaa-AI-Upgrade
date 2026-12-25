import sys


data = sys.stdin.read().split()
d, s = int(data[0]), data[1]
x = y = 0
path = []
for c in s:
    x += (c == "E") - (c == "W")
    y += (c == "N") - (c == "S")
    path.append((x, y))
n = len(s)
def scan(k):
    for j, (px, py) in enumerate(path, 1):
        if abs(px + k * x) + abs(py + k * y) >= d:
            return k * n + j
    return None
found = scan(0)
if found is None and (x or y):
    size = abs(x) + abs(y)
    days = (d + size - 1) // size
    found = scan(max(0, days - 2))
    if found is None:
        found = scan(days - 1)
    if found is None:
        found = days * n
print(-1 if found is None else found)
