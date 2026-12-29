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


def day(x):
    return re.fullmatch("[0-9]{4}-[01][0-9]-[0-3][0-9]", x) is not None


def span(a, b):
    return all(re.fullmatch("[01][0-9]:[0-5][0-9]|2[0-3]:[0-5][0-9]", x) for x in (a, b)) and a < b


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"sessions", "change"} and set(c["change"]) == {"from", "evening", "most"}, "sessions and change")
    need(day(c["change"]["from"]) and span(*c["change"]["evening"]) and 0 <= c["change"]["most"] <= 100000000, "change")
    need(len(c["sessions"]) <= 200 and len({s["id"] for s in c["sessions"]}) == len(c["sessions"]), "too many, or an id twice")
    for s in c["sessions"]:
        need(span(s["from"], s["to"]) and 1 <= s["rate"] <= 1000000 and day(s["day"]) and day(s["booked"]), "a session")
        need("moved" not in s or day(s["moved"]) and s["moved"] >= s["booked"], "moved")

need(AT == len(DATA), "extra lines at the end")
