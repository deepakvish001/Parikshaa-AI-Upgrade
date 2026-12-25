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


t, = ints(1, 1, 500)
for _ in range(t):
    need(AT < len(DATA), "a line is missing")
    p = DATA[AT].split(" ", 1)
    AT += 1
    need(len(p) == 2 and p[0].isdigit() and int(p[0]) <= 100, "bad k")
    s = p[1]
    need(1 <= len(s) <= 60 and all(c in " -" or (c.isascii() and c.isalnum()) for c in s), "bad code")
    need(any(c.isalnum() for c in s), "no letter or digit")

need(AT == len(DATA), "extra lines at the end")
