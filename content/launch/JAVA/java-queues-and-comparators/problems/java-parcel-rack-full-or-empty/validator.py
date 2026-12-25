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


c1, c2, q = ints(3, 1)
need(q <= 5000 and c1 <= 5000 and c2 <= 5000, "a number is too large")
for _ in range(q):
    p = line().split()
    need(len(p) >= 2 and p[0] in ("add", "offer", "remove", "poll", "element", "peek") and p[1] in ("1", "2"), "bad command")
    need(len(p) == (3 if p[0] in ("add", "offer") else 2), "bad command length")
    if len(p) == 3:
        need(1 <= len(p[2]) <= 8 and p[2].isalpha() and p[2].islower() and p[2] not in ("null", "true", "false"), "bad name")

need(AT == len(DATA), "extra lines at the end")
