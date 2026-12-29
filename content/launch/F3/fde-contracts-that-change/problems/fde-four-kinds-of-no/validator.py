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
    need(set(c) == {"status", "body"}, "status and body")
    need(type(c["status"]) is int and 200 <= c["status"] <= 599, "status out of range")
    need(isinstance(c["body"], str) and len(c["body"]) <= 600, "body is a text of at most 600")
    try:
        o = json.loads(c["body"])
    except ValueError:
        continue
    if isinstance(o, dict) and isinstance(o.get("errors"), list):
        for e in o["errors"]:
            need(isinstance(e, dict) and isinstance(e.get("field"), str) and isinstance(e.get("reason"), str), "an item of errors has field and reason")

need(AT == len(DATA), "extra lines at the end")
