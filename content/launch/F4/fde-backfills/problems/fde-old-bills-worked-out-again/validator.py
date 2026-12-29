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
    need(set(c) == {"orders", "bills"}, "orders and bills")
    need(1 <= len(c["orders"]) <= 12 and len(c["bills"]) <= 40, "too many orders or bills")
    need(len({(o["from"], o["signed"]) for o in c["orders"]}) == len(c["orders"]), "two orders with the same days")
    for o in c["orders"]:
        cuts = [s[0] for s in o["slabs"]]
        need(1 <= len(cuts) <= 5 and cuts[-1] is None and None not in cuts[:-1], "only the last slab is open")
        need(all(0 < x for x in cuts[:-1]) and all(a < b for a, b in zip(cuts, cuts[1:-1])), "upto must grow")
        need(0 <= o["fixed"] <= 100000 and all(0 <= s[1] <= 2000 for s in o["slabs"]), "a price is out of range")
    for b in c["bills"]:
        need(b["read_on"] <= b["printed_on"] and 0 <= b["units"] <= 20000 and b["amount"] >= 0, "a bad bill")

need(AT == len(DATA), "extra lines at the end")
