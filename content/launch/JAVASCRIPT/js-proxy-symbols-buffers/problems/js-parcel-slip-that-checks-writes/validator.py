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


f, q = ints(2, 1)
need(f <= 8 and q <= 2000, "f or q is too large")
names = []
for _ in range(f):
    p = line().split()
    need(len(p) == 4 and p[0].isalpha(), "bad field")
    lo, hi, v = map(int, p[1:])
    need(-10**6 <= lo <= v <= hi <= 10**6, "bad range")
    names.append(p[0])
need(len(set(names)) == f, "a field twice")
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("set", "raw", "get", "drop"), "bad operation")
    if p[0] in ("get", "drop"):
        need(len(p) == 2, "bad operation")
        need(p[0] == "drop" or p[1] in names, "unknown field read")
    else:
        need(len(p) == 3, "bad operation")
        if p[0] == "raw":
            need(p[1] in names and abs(int(p[2])) <= 10**6, "bad raw write")

need(AT == len(DATA), "extra lines at the end")
