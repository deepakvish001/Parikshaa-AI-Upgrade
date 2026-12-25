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
need(q <= 200, "q is too large")
import re
for _ in range(q):
    words = line().split()
    need(1 <= len(words) <= 12, "bad number of shares")
    for w in words:
        need(re.fullmatch(r"\d{1,4}/\d{1,4}", w) is not None, "bad share")
        a, b = map(int, w.split("/"))
        need(a <= 1000 and 1 <= b <= 1000, "out of range")

need(AT == len(DATA), "extra lines at the end")
