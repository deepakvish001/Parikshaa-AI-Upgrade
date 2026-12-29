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


def record():
    """A JSON line as it is: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
import re
for _ in range(t):
    c = record()
    need(set(c) == {"book", "lines"}, "book and lines")
    need(1 <= len(c["book"]) <= 50 and 1 <= len(c["lines"]) <= 50, "a size out of range")
    for k, p in c["book"].items():
        need(re.fullmatch("[1-9][0-9]{2}", k) is not None and set(p) == {"city", "state"}, "a place of the book")
        need(all(re.fullmatch(r"[A-Za-z]+( [A-Za-z]+)*", v) for v in p.values()), "a name of a city or state")
    for x in c["lines"]:
        need(len(x) <= 160 and x.isprintable(), "at most 160 letters")
        need(re.search(r"[0-9] [1-9][0-9]{2} [0-9]{3}(?![0-9])", x) is None, "a PIN with a space right after another number")

need(AT == len(DATA), "extra lines at the end")
