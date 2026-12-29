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
    need(set(c) == {"branches", "reports"}, "branches and reports")
    names = c["branches"]
    need(1 <= len(names) <= 40 and len(set(names)) == len(names), "1 to 40 different names")
    need(len(c["reports"]) <= 120, "at most 120 reports")
    for r in c["reports"]:
        need(set(r) == {"branch", "sold"} and r["branch"] in names, "a report of a known branch")
        need(r["sold"] is None or type(r["sold"]) is int and 0 <= r["sold"] <= 10000000, "sold out of range")

need(AT == len(DATA), "extra lines at the end")
