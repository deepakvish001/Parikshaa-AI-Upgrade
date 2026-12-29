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
    rows = json.loads(line())
    need(isinstance(rows, list) and len(rows) <= 1000, "up to 1000 rows")
    for r in rows:
        need(set(r) == {"kind", "old_ok", "new_ok"} and isinstance(r["kind"], str) and r["kind"] != "", "kind, old_ok and new_ok")
        need(isinstance(r["old_ok"], bool) and isinstance(r["new_ok"], bool), "old_ok and new_ok are true or false")

need(AT == len(DATA), "extra lines at the end")
