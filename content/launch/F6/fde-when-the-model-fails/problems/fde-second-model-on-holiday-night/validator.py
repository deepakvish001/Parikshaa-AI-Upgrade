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
KINDS = {"busy", "down", "timeout", "key", "quota", "bad_request", "refused"}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"system", "turns", "room", "main", "second"}, "the five parts of a case")
    need(1 <= c["room"] <= 1000 and len(c["system"].split()) <= 40, "room or system")
    need(1 <= len(c["turns"]) <= 30 and c["turns"][-1]["who"] == "passenger", "the turns")
    for x in c["turns"]:
        need(x["who"] in ("passenger", "helper") and 1 <= len(x["text"].split()) <= 40, "a turn")
    for p in ("main", "second"):
        need(list(c[p]) == ["text"] and c[p]["text"] or list(c[p]) == ["error"] and c[p]["error"] in KINDS, "a reply")

need(AT == len(DATA), "extra lines at the end")
