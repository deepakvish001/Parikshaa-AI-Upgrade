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
    need(set(c) == {"when", "budget", "sent_on"}, "when, budget and sent_on")
    need(all(c[k] is None or len(c[k]) <= 40 for k in ("when", "budget")), "at most 40 letters")
    need(re.fullmatch("20[0-9]{2}-[0-9]{2}-[0-9]{2}", c["sent_on"]) and "2024-01-01" <= c["sent_on"] <= "2035-12-31", "sent_on out of range")
    need(all(2000 <= int(y) <= 2099 for y in re.findall("[0-9]{4}", c["when"] or "")), "a year out of range")

need(AT == len(DATA), "extra lines at the end")
