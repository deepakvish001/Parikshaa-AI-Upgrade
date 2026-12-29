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
    need(set(c) == {"rows", "rule", "between"}, "rows, rule and between")
    need(len(c["rows"]) <= 60 and len(c["between"]) <= 20, "too many rows or steps")
    need(len({r["sku"] for r in c["rows"]}) == len(c["rows"]), "a sku is there once")
    need(all(set(r) == {"sku", "group", "price"} and 1 <= r["price"] <= 10**7 for r in c["rows"]), "a row out of range")
    need(-90 <= c["rule"]["percent"] <= 100 and 1 <= c["rule"]["step"] <= 1000, "a rule out of range")
    for a in c["between"]:
        need((a[0] == "set" and len(a) == 4 and 1 <= a[3] <= 10**7) or (a[0] == "drop" and len(a) == 2), "set or drop")

need(AT == len(DATA), "extra lines at the end")
