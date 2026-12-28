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
t = ints(1, 1, 60)[0]
for _ in range(t):
    form = json.loads(line())
    call = json.loads(line())
    need(isinstance(form, list) and 1 <= len(form) <= 200, "1 to 200 boxes")
    need(len(set(b["name"] for b in form)) == len(form), "different names")
    for b in form:
        need(sorted(b) == ["high", "low", "must", "name", "type", "words"], "six keys")
        need(b["type"] in ("int", "number", "text", "flag"), "a known type")
        need(b["type"] in ("int", "number") or (b["low"] is None and b["high"] is None), "limits only for numbers")
        need(b["type"] == "text" or b["words"] is None, "words only for texts")
    need(isinstance(call, dict) and len(call) <= 400, "at most 400 names")
    need(all(k and " " not in k for k in list(call) + [b["name"] for b in form]), "names without spaces")

need(AT == len(DATA), "extra lines at the end")
