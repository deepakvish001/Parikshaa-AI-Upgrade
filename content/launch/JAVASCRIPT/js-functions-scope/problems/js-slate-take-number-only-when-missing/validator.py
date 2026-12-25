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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
for _ in range(q):
    w = line().split()
    need(3 <= len(w) <= 5, "bad call")
    unit, k, scene = int(w[0]), int(w[1]), int(w[2])
    need(unit in (1, 2) and 1 <= k <= 3 and len(w) == 2 + k and 1 <= scene <= 50, "bad call")
    if k >= 2:
        need(w[3] in ("-", "null") or 0 <= int(w[3]) <= 999, "bad take")
    if k == 3:
        need(w[4] == "-" or (1 <= len(w[4]) <= 8 and w[4].isalpha() and w[4].islower()), "bad label")

need(AT == len(DATA), "extra lines at the end")
