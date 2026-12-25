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


def low(s, hi):
    return 1 <= len(s) <= hi and s.isascii() and s.isalpha() and s.islower()
need(low(line(), 10) and low(line(), 10), "bad start")
q, = ints(1, 1)
need(q <= 200, "q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[1] in ("A", "B"), "bad command")
    if p[0] == "flip":
        need(len(p) == 2, "bad flip")
    else:
        need(p[0] in ("add", "drop") and len(p) == (4 if p[0] == "add" else 3), "bad command")
        need(-5 <= int(p[2]) <= 2000, "bad pos")
        if p[0] == "add":
            need(low(p[3], 5), "bad piece")

need(AT == len(DATA), "extra lines at the end")
