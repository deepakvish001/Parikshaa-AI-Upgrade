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
    need(set(c) == {"old", "answers"}, "old and answers")
    need(c["old"] is None or 0 <= c["old"] <= 5000, "old out of range")
    need(1 <= len(c["answers"]) <= 48, "1 to 48 answers")
    for a in c["answers"]:
        need(set(a) == {"status", "body"} and isinstance(a["body"], str), "status and body")
        need(200 <= a["status"] <= 599, "status out of range")
        if a["status"] == 200:
            need(0 <= json.loads(a["body"])["available"] <= 5000, "available out of range")

need(AT == len(DATA), "extra lines at the end")
