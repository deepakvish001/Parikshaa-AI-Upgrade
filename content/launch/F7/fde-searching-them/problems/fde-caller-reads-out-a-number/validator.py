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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"question", "circulars", "offices"}, "question, circulars and offices")
    need(1 <= len(c["offices"]) <= 6 and all(re.fullmatch("[A-Z]{2,4}", o) for o in c["offices"]), "offices")
    need(len(c["circulars"]) <= 100 and len({x["number"] for x in c["circulars"]}) == len(c["circulars"]), "circulars")
    for x in c["circulars"]:
        need(re.fullmatch(r"[A-Z]{2,4}/[1-9]\d{0,3}/\d\d", x["number"]) is not None and len(x["text"]) <= 300, "number or text")
    for text in [c["question"]] + [x["text"] for x in c["circulars"]]:
        need(len(text) <= 300 and not re.search(r"[A-Za-z][\s/.\-]+0+[\s/.\-]", text), "a serial number of zero, or a long text")

need(AT == len(DATA), "extra lines at the end")
