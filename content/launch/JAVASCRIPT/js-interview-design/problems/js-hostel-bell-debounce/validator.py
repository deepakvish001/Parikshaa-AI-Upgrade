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


m, q = ints(2, 1)
need(m <= 5 and q <= 2000, "m or q is too large")
ints(m, 1, 10 ** 6)
before = 0
for _ in range(q):
    p = line().split(" ")
    need(len(p) >= 3 and p[1] in ("press", "cancel", "flush"), "bad event")
    need(len(p) == (4 if p[1] == "press" else 3), "bad event length")
    need(before <= int(p[0]) <= 10 ** 9 and 1 <= int(p[2]) <= m, "time or button")
    before = int(p[0])
    if p[1] == "press":
        need(1 <= len(p[3]) <= 8 and p[3].isalpha() and p[3].islower(), "bad name")

need(AT == len(DATA), "extra lines at the end")
