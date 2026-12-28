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


import math
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n = ints(1, 1, 30)[0]
    info = []
    for i in range(n):
        w = line().split()
        need(len(w) >= 2, "an op and its numbers")
        if w[0] == "leaf":
            r, c = int(w[1]), int(w[2])
            v = [float(x) for x in w[3:]]
            need(r >= 1 and c >= 1 and len(v) == r * c, "r times c values")
            need(all(-1000 <= x <= 1000 for x in v), "leaf values")
            total += r * c
            info.append((r, c, max(abs(x) for x in v)))
            continue
        a = int(w[1])
        need(0 <= a < i, "an earlier line")
        r, c, top = info[a]
        if w[0] in ("add", "mul"):
            b = int(w[2])
            need(len(w) == 3 and 0 <= b < i and info[b][:2] == (r, c), "an earlier line of equal shape")
            top = top + info[b][2] if w[0] == "add" else top * info[b][2]
        elif w[0] == "scale":
            need(len(w) == 3, "a and k")
            top *= abs(float(w[2]))
        elif w[0] == "tanh":
            need(len(w) == 2, "a")
            top = 1.0
        elif w[0] == "top":
            need(len(w) == 2, "a")
            top, c = top + math.log(c), 1
        else:
            need(w[0] == "snap" and len(w) == 5, "a known op")
            step, lo, hi = map(float, w[2:])
            need(step in (0.25, 0.5, 1.0, 2.0) and -1000 <= lo < hi <= 1000 and lo % step == 0 == hi % step, "step, lo, hi")
            top = max(abs(lo), abs(hi))
        need(top < 1000000, "numbers stay under 1000000")
        info.append((r, c, top))
need(total <= 60000, "total size")

need(AT == len(DATA), "extra lines at the end")
