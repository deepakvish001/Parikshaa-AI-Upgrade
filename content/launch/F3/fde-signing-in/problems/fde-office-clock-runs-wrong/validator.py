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
def ms(x):
    return isinstance(x, int) and 10 ** 12 <= x <= 4 * 10 ** 12
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"now", "replies"} and ms(c["now"]) and len(c["replies"]) <= 50, "now and up to 50 replies")
    for r in c["replies"]:
        need(set(r) == {"sent", "back", "headers"} and ms(r["sent"]) and ms(r["back"]), "sent and back")
        d = r["headers"].get("Date", "")
        need(d in ("", "0", "-1", "soon") or re.fullmatch(r"(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d\d [A-Z][a-z]{2} \d{4} \d\d:\d\d:\d\d GMT", d) is not None, "a Date")

need(AT == len(DATA), "extra lines at the end")
