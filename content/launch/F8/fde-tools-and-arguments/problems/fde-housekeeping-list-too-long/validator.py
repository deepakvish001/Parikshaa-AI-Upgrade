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
    need(set(c) == {"rows", "start", "limit"}, "rows, start and limit")
    need(0 <= c["start"] <= len(c["rows"]) <= 2000 and 120 <= c["limit"] <= 8000, "start or limit out of range")
    for r in c["rows"]:
        need(isinstance(r.get("id"), str) and 1 <= len(r["id"]) <= 12, "an id of 1 to 12 characters")
        need(all(v is None or isinstance(v, (str, int)) for v in r.values()), "a value")

need(AT == len(DATA), "extra lines at the end")
