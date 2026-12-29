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


import json, re
from datetime import date
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"dates", "numbers", "received"} and len(c["dates"]) <= 40 and len(c["numbers"]) <= 40, "dates, numbers, received; at most 40 each")
    need(date.fromisoformat(c["received"]).isoformat() == c["received"], "received is a real date")
    for d in c["dates"]:
        need(re.fullmatch(r"20\d\d([/.-])\d{1,2}\1\d{1,2}|\d{1,2}([/.-])\d{1,2}\2(20)?\d\d", d), "a date in three parts")
    for x in c["numbers"]:
        need(len(x) <= 12 and re.fullmatch(r"\d([\d.,]*\d)?", x), "a number of digits, commas and dots")

need(AT == len(DATA), "extra lines at the end")
