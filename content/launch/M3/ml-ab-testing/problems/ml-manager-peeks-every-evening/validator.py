import sys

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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4 and head[0].isdigit() and head[1].isdigit() and head[3].isdigit(), "R, D, line, percent")
    r, d, cut, percent = int(head[0]), int(head[1]), float(head[2]), int(head[3])
    need(1 <= r <= 5000 and 1 <= d <= 100 and 0 <= cut <= 10 and percent <= 100, "R, D, line or percent out of range")
    total += r * d
    var = [float(x) for x in line().split()]
    need(len(var) == d and all(0.01 <= v <= 10000 for v in var), "D variances")
    for _ in range(r):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-1000 <= g <= 1000 for g in row), "D gains")
        s = v = 0.0
        for g, w in zip(row, var):
            s, v = s + g, v + w
            z = abs(s) / v ** 0.5
            need(z == cut == 0 or abs(z - cut) > 1e-9, "a z value lies on the line")
need(total <= 60000, "the sum of R times D is at most 60000")

need(AT == len(DATA), "extra lines at the end")
