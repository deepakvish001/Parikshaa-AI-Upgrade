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
need(q <= 100, "q is too large")
total = 0
for _ in range(q):
    o = json.loads(line(), parse_float=str)
    need(0 <= o["tax"] <= 40 and len(o["items"]) <= 50, "bad order")
    total += len(o["items"])
    for it in o["items"]:
        need(1 <= it["qty"] <= 1000 and 0 <= float(it["price"]) <= 1000000, "bad item")
        need(it["name"].isalpha() and it["name"].islower() and len(it["name"]) <= 10, "bad name")
        need("." not in str(it["price"]) or len(str(it["price"]).split(".")[1]) <= 3, "too many decimals")
need(total <= 3000, "too many items")

need(AT == len(DATA), "extra lines at the end")
