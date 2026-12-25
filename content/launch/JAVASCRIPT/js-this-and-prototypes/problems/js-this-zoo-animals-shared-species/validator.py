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


q = ints(1, 1)[0]
need(q <= 2000, "q is too large")
made = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("1", "2", "3", "4", "5"), "bad operation")
    need(len(p) == (2 if p[0] in ("2", "3") else 3), "wrong length")
    if p[0] in ("1", "4"):
        need(1 <= int(p[1]) <= 4, "bad species")
        if p[0] == "1":
            made += 1
    else:
        need(1 <= int(p[1]) <= made, "bad animal")
        if p[0] == "5":
            need(1 <= int(p[2]) <= 100, "bad meal")

need(AT == len(DATA), "extra lines at the end")
