import sys


data = sys.stdin.read().split()
d, s = int(data[0]), data[1]
x = y = 0
dx = s.count("E") - s.count("W")
dy = s.count("N") - s.count("S")
minute = 0
days = 2 * d + 3
for day in range(days):
    for c in s:
        minute += 1
        if c == "N":
            y += 1
        elif c == "S":
            y -= 1
        elif c == "E":
            x += 1
        else:
            x -= 1
        if abs(x) + abs(y) >= d:
            print(minute)
            raise SystemExit
    if dx == 0 and dy == 0:
        break
print(-1)
