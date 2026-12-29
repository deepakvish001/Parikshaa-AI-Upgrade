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
    need(set(c) == {"rows"} and len(c["rows"]) <= 200, "rows, at most 200")
    for r in c["rows"]:
        need(set(r) == {"name", "phone", "camp"}, "name, phone and camp")
        need(r["name"] is None or isinstance(r["name"], str) and len(r["name"]) <= 60, "name is text or null")
        need(isinstance(r["camp"], str) and len(r["camp"]) <= 60, "camp is text")
        need(r["phone"] is None or isinstance(r["phone"], str) and len(r["phone"]) <= 60 or type(r["phone"]) is int and 0 <= r["phone"] < 10 ** 12, "phone is text, a number or null")

need(AT == len(DATA), "extra lines at the end")
