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


n, = ints(1, 0, 5000)
p = line().split()
need(len(p) == n and all(-1000 <= int(x) <= 1000 for x in p), "bad tokens")
m, = ints(1, 0, 8)
for _ in range(m):
    p = line().split()
    need(p[0] in ("add", "times", "keep", "take"), "unknown station")
    need(len(p) == (3 if p[0] == "keep" else 2), "wrong number of words")
    if p[0] == "keep":
        d, r = int(p[1]), int(p[2])
        need(1 <= d <= 10 and 0 <= r < d, "bad keep")
    elif p[0] == "take":
        need(0 <= int(p[1]) <= 5000, "bad take")
    else:
        need(-10 <= int(p[1]) <= 10, "bad x")
ints(1, 0, 5000)

need(AT == len(DATA), "extra lines at the end")
