import sys


def read(name):
    with open(name) as f:
        return f.read().split()


def error(counts, paints):
    total = whole = 0
    for (r, g, b), many in counts.items():
        total += many * min((r - p[0]) ** 2 + (g - p[1]) ** 2 + (b - p[2]) ** 2 for p in paints)
        whole += many
    return total / whole


def refuse(why):
    print(why)
    sys.exit(1)


data = [int(x) for x in read(sys.argv[1])]
good = [float(x) for x in read(sys.argv[2])]
try:
    mine = [float(x) for x in read(sys.argv[3])]
except (ValueError, UnicodeDecodeError):
    refuse("the output holds something that is not a number")
if len(mine) != len(good):
    refuse("expected %d numbers, found %d" % (len(good), len(mine)))
if not all(0 <= v <= 255 for v in mine):
    refuse("a paint value must be from 0 to 255")
at, seen = 1, 0
for case in range(1, data[0] + 1):
    h, w, k = data[at:at + 3]
    at += 3
    counts = {}
    for i in range(at, at + 3 * h * w, 3):
        key = (data[i], data[i + 1], data[i + 2])
        counts[key] = counts.get(key, 0) + 1
    at += 3 * h * w
    a = [good[seen + 3 * j:seen + 3 * j + 3] for j in range(k)]
    b = [mine[seen + 3 * j:seen + 3 * j + 3] for j in range(k)]
    seen += 3 * k
    bar, got = 1.3 * error(counts, a) + 0.01, error(counts, b)
    if not got <= bar:
        refuse("image %d: error %.4f is above the bar %.4f" % (case, got, bar))
sys.exit(0)
