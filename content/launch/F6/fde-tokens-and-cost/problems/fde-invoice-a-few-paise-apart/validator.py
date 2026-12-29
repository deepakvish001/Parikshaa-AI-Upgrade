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


import json, re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rows", "tax"} and len(c["rows"]) <= 750, "rows (at most 750) and tax")
    need(re.fullmatch(r"\d{1,3}(\.\d{1,2})?", c["tax"]) and float(c["tax"]) <= 100, "tax out of range")
    for r in c["rows"]:
        need(set(r) == {"model", "kind", "tokens", "price"} and r["kind"] in ("input", "cached", "output"), "a row's names")
        need(0 <= r["tokens"] <= 10 ** 9, "tokens out of range")
        need(re.fullmatch(r"\d{1,4}(\.\d{1,6})?", r["price"]) and float(r["price"]) <= 1000, "price out of range")

need(AT == len(DATA), "extra lines at the end")
