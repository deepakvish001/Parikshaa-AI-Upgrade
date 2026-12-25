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


(t,) = ints(1, 1, 1000)
total = 0
for _ in range(t):
    h, w, p, q = ints(4, 1, 200)
    need(p <= h and q <= w, "too many chosen")
    total += h * w
    for _ in range(h):
        ints(w, 0, 100000)
    r = ints(p, 0, h - 1)
    c = ints(q, 0, w - 1)
    need(len(set(r)) == p and len(set(c)) == q, "repeat")
need(total <= 30000, "too many cells")

need(AT == len(DATA), "extra lines at the end")
