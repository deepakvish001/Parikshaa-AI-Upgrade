import math
import sys
from bisect import bisect_left, bisect_right

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


def settled(known, asked, peg):
    """For rings and for petals: the colours the known dots next to each asked dot agree on, or None; and how often the colour changes."""
    found = []
    for rings in (True, False):
        def place(x, y):
            x, y = x - peg[0], y - peg[1]
            return math.hypot(x, y) if rings else math.atan2(y, x)
        line = sorted((place(x, y), c) for x, y, c in known)
        changes = sum(1 for p, q in zip(line, line[1:]) if p[1] != q[1]) + (not rings and line[0][1] != line[-1][1])
        if not rings:
            turn = 2 * math.pi
            line = [(v - turn, c) for v, c in line] + line + [(v + turn, c) for v, c in line]
        spots, colours = [v for v, _ in line], []
        for x, y in asked:
            v = place(x, y)
            i, j = bisect_right(spots, v), bisect_left(spots, v)
            near = [spots[i - 1]] if i else []
            near += [spots[j]] if j < len(spots) else []
            seen = {c for w in near for _, c in line[bisect_left(spots, w - 1e-7):bisect_right(spots, w + 1e-7)]}
            colours.append(seen.pop() if len(seen) == 1 else None)
        found.append((colours, changes))
    return found


t = ints(1, 1, 60)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "n, m and the peg")
    n, m = int(row[0]), int(row[1])
    need(1 <= n <= 150 and 1 <= m <= 400, "n from 1 to 150, m from 1 to 400")
    need(all(abs(float(v)) <= 100000 for v in row[2:]), "the peg is within 100000")
    peg = (float(row[2]), float(row[3]))
    known, asked = [], []
    for i in range(n + m):
        row = line().split()
        need(len(row) == (3 if i < n else 2), "x and y, and a colour for a known dot")
        need(all(abs(float(v)) <= 100000 for v in row[:2]), "a place is within 100000")
        need(i >= n or row[2] in ("0", "1", "2", "3"), "a colour is 0, 1, 2 or 3")
        if i < n:
            known.append((float(row[0]), float(row[1]), int(row[2])))
        else:
            asked.append((float(row[0]), float(row[1])))
    # the promise: read as rings or as petals, the known dots next to every asked dot agree, and only one reading is possible
    (rings, turns_r), (petals, turns_p) = settled(known, asked, peg)
    one, two = None not in rings, None not in petals
    need(one or two, "an asked colour is not settled by the known dots")
    need(rings == petals or one != two, "rings and petals both fit and give different colours")
    need(rings == petals or (turns_r < turns_p) == one, "the wrong kind has fewer changes of colour")

need(AT == len(DATA), "extra lines at the end")
