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


n = ints(1, 1, 2000)[0]
import re
for _ in range(n):
    parts = line().split()
    need(len(parts) == 2, "a line needs visits and a name")
    need(parts[0].isdigit() and 1 <= int(parts[0]) <= 10**7, "visits out of range")
    need(len(parts[1]) <= 30 and re.fullmatch(r"[a-z]+(\.[a-z]+)*", parts[1]) is not None, "bad name")

need(AT == len(DATA), "extra lines at the end")
