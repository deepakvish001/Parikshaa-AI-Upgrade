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
    need(set(c) == {"text", "codes"}, "text and codes")
    need(c["text"] == "" or all(w for w in c["text"].split(" ")), "one space between words")
    need(len(c["text"].split(" ")) <= 60 and len(c["codes"]) <= 200, "too many words or codes")
    need(len(set(c["codes"])) == len(c["codes"]) and all(re.fullmatch("[A-Z0-9-]{4,12}", x) for x in c["codes"]), "different codes of capitals, digits and hyphens")

need(AT == len(DATA), "extra lines at the end")
