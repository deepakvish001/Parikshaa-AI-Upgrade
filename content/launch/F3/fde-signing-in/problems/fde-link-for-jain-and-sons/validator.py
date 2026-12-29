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
from urllib.parse import unquote
t = ints(1, 1, 200)[0]
for _ in range(t):
    q = json.loads(line())
    need(isinstance(q, str) and len(q) <= 3000, "a query of up to 3000 letters")
    need(re.fullmatch(r"([!-$'-~]|&|%[0-9A-Fa-f]{2})*", q) is not None and "#" not in q and "?" not in q, "letters of a query")
    need(re.search(r"%(?![0-9A-Fa-f]{2})", q) is None, "a % without two hex digits")
    try:
        unquote(q, errors="strict")
        ok = True
    except UnicodeDecodeError:
        ok = False
    need(ok, "not UTF-8")

need(AT == len(DATA), "extra lines at the end")
