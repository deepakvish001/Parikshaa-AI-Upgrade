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
    need(set(c) == {"flat", "saves"}, "flat and saves")
    need(1 <= len(c["flat"]) <= 8, "1 to 8 fields")
    need(1 <= len(c["saves"]) <= 20, "1 to 20 saves")
    for s in c["saves"]:
        need(set(s) == {"change", "status", "body"} and isinstance(s["body"], str), "change, status and body")
        need(200 <= s["status"] <= 599 and len(s["change"]) >= 1, "status or change")
        need(s["status"] != 204 or s["body"] == "", "a 204 has no body")
        if s["status"] == 200:
            need(1 <= len(json.loads(s["body"])) <= 8, "a 200 has the whole record")

need(AT == len(DATA), "extra lines at the end")
