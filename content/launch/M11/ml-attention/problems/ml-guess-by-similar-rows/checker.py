import math
import sys

UNIT = {2: (1.0, 1000.0, 5.0, 2000.0), 3: (50.0, 1.0, 160.0, 7.0), 4: (2.0, 3000.0, 4.0, 5000.0)}


def refuse(why):
    print(why)
    sys.exit(1)


def kind(classes, x, y):
    a, b, p, q = UNIT[classes]
    u, v = (x - p) / a, (y - q) / b
    if classes == 2:
        return 1 if u * u + v * v < 0.5 else 0
    if classes == 3:
        return min(2, int((math.atan2(v, u) + math.pi) / (2 * math.pi / 3)))
    return 2 * (u > 0) + (v > 0)


data = open(sys.argv[1]).read().split()
said = open(sys.argv[3]).read().split()
n, d, classes, m = (int(x) for x in data[:4])
new = data[4 + n * (d + 1):]
if len(said) != m:
    refuse("expected %d guesses, got %d" % (m, len(said)))
names = {str(c): c for c in range(classes)}
if any(x not in names for x in said):
    refuse("a guess is not a class number")
right = sum(names[x] == kind(classes, float(new[i * d]), float(new[i * d + 1])) for i, x in enumerate(said))
if right * 100 < 85 * m:
    refuse("%d of %d guesses are right, the bar is 85 percent" % (right, m))
print("%d of %d guesses are right" % (right, m))
