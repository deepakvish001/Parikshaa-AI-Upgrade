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


n, q = ints(2, 1, 10**6)
need(q <= 10**5, "at most 10^5 commands")
asked = 0
for k in range(q):
    p = line().split()
    need(len(p) > 0, "empty line")
    if p[0] in ("on", "off"):
        need(len(p) == 2 and p[1].isdigit() and 1 <= int(p[1]) <= n, "a light from 1 to n")
    else:
        need(len(p) == 1 and p[0] in ("flip", "all", "any", "count"), "unknown command")
        if p[0] != "flip":
            asked += 1
need(asked >= 1, "at least one question")

need(AT == len(DATA), "extra lines at the end")
