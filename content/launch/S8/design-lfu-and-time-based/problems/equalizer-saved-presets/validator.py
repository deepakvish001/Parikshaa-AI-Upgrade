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


n, q = ints(2, 1, 10**5)
need(q <= 50000, "q too large")
saved = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("M", "S", "L") and len(p) == (1 if p[0] == "S" else 3), "bad operation")
    if p[0] == "S":
        saved += 1
    elif p[0] == "M":
        need(1 <= int(p[1]) <= n and 0 <= int(p[2]) <= 10**6, "move out of range")
    else:
        need(0 <= int(p[1]) < saved and 1 <= int(p[2]) <= n, "question out of range")

need(AT == len(DATA), "extra lines at the end")
