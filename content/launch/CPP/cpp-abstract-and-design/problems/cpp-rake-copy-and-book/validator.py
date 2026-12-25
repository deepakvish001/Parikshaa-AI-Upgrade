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
    need(p and p[0] in "123456" and len(p[0]) == 1, "bad kind")
    need(len(p) == {"1": 3, "2": 3, "3": 1, "4": 1, "5": 1, "6": 3}[p[0]], "wrong length")
    if p[0] == "1":
        made += 1
        need(p[1] in ("S", "C") and p[2].isdigit() and 1 <= int(p[2]) <= 100000, "bad coach")
    elif p[0] in "26":
        need(p[1].isdigit() and p[2].isdigit() and 1 <= int(p[1]) <= 2000 and 1 <= int(p[2]) <= 100000, "bad booking")
need(made <= 200, "too many coaches")

need(AT == len(DATA), "extra lines at the end")
