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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"calls"} and 1 <= len(c["calls"]) <= 200, "1 to 200 calls")
    for call in c["calls"]:
        need(all(isinstance(x, str) and x for x in call), "a call is texts")
        need(len(call) == {"joined": 3, "left": 3, "working": 1, "name_of": 2, "left_on": 2}.get(call[0]), "a method and its arguments")
        need(call[0] != "left" or re.fullmatch(r"20\d\d-[01]\d-[0-3]\d", call[2]) is not None, "a day")

need(AT == len(DATA), "extra lines at the end")
