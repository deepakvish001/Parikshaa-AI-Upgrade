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


import re
code = line()
need(re.fullmatch(r"[A-Z0-9]{1,300}", code) is not None, "bad code")
q = ints(1, 1, 1000)[0]
for i in range(1, q + 1):
    f = line().split(" ")
    need(len(f) == 3, "bad correction")
    need(f[0].isdigit() and int(f[0]) < i, "bad version")
    need(re.fullmatch(r"-?\d+", f[1]) is not None and -1000 <= int(f[1]) <= 1000, "bad position")
    need(re.fullmatch(r"[A-Z0-9]", f[2]) is not None, "bad letter")

need(AT == len(DATA), "extra lines at the end")
