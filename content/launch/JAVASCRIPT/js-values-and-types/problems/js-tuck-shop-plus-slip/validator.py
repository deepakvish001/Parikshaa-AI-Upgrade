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


import json
import re
q = ints(1, 1, 1000)[0]
total = 0
for _ in range(q):
    a = json.loads(line())
    need(isinstance(a, list) and 1 <= len(a) <= 200, "slip length")
    total += len(a)
    for x in a:
        if isinstance(x, str):
            need(re.fullmatch(r"[0-9]{1,4}", x) is not None, "digit string")
        else:
            need(type(x) is int and -1000 <= x <= 1000, "number entry")
need(total <= 5000, "too many entries")

need(AT == len(DATA), "extra lines at the end")
