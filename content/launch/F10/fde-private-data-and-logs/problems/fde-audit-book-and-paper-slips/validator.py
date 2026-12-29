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
    need(set(c) == {"lines", "slips", "emptied", "start"}, "lines, slips, emptied, start")
    need(len(c["lines"]) <= 100 and len(c["slips"]) <= 10 and len(c["start"]) == 12, "sizes")
    for part in ("lines", "slips"):
        last = 0
        for x in c[part]:
            need(last < x["n"] <= 1000000 and len(x["seal"]) == 12, "n grows, seals of 12 characters")
            last = x["n"]
    for x in c["lines"]:
        need(set(x) == {"n", "body", "digest", "prev", "seal"} and len(x["digest"]) == len(x["prev"]) == 12, "a line's parts")
        need(x["body"] is None or isinstance(x["body"], dict), "a body is a dict or null")

need(AT == len(DATA), "extra lines at the end")
