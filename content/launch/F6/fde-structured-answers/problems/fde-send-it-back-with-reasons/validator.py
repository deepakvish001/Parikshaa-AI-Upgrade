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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"message", "max_tries", "first", "fixes"}, "message, max_tries, first and fixes")
    need(1 <= c["max_tries"] <= 8 and len(c["message"]) <= 300 and isinstance(c["first"], str), "max_tries, message or first")
    need(set(c["fixes"]) <= {"kind", "city", "travellers", "date", "reply"}, "fixes are for the fields and for reply")
    need(all(isinstance(v, list) and v for v in c["fixes"].values()), "at least one value for each field")
    need(all(isinstance(x, str) for x in c["fixes"].get("reply", [])), "a reply is a text")

need(AT == len(DATA), "extra lines at the end")
