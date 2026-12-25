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
q = ints(1, 1)[0]
need(q <= 200, "q is too large")
for _ in range(q):
    d = json.loads(line())
    op = d["op"]
    if op in ("yard", "stack"):
        need(0 <= d["tiles" if op == "yard" else "bags"] <= 10 ** 30, "out of range")
    elif op == "floor":
        need(1 <= d["length"] <= 10 ** 18 and 1 <= d["width"] <= 10 ** 18, "out of range")
    else:
        need(op == "team", "unknown op")
        need(0 <= d["guards"] <= 100 and 0 <= d["porters"] <= 100, "too many people")
        need(0 <= d["need"] <= d["size"] <= 200, "bad size")

need(AT == len(DATA), "extra lines at the end")
