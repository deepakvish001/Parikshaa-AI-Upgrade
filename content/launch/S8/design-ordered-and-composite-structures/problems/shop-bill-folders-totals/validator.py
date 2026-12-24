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


q = ints(1, 1, 2 * 10**4)[0]


def good(path):
    names = path[1:].split("/")
    return path[:1] == "/" and 1 <= len(names) <= 6 and all(1 <= len(x) <= 8 and x.isascii() and x.isalnum() and x == x.lower() for x in names)


for _ in range(q):
    p = line().split()
    need((p[0] == "T" and len(p) == 2) or (p[0] in ("S", "M") and len(p) == 3), "bad operation")
    need(good(p[1]) or (p[0] == "T" and p[1] == "/"), "bad path")
    if p[0] == "S":
        need(1 <= int(p[2]) <= 10**6, "bad amount")
    if p[0] == "M":
        need(good(p[2]), "bad path")

need(AT == len(DATA), "extra lines at the end")
