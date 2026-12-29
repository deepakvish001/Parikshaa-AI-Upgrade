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
def record():
    """A line as it is: cells may hold several spaces."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return json.loads(DATA[AT - 1])
t = ints(1, 1, 200)[0]
for _ in range(t):
    rows = record()
    need(isinstance(rows, list) and len(rows) <= 60, "a list of 0 to 60 rows")
    for r in rows:
        need(isinstance(r, dict) and set(r) <= {"name", "class", "age", "phone"}, "name, class, age and phone")
        need(all(v is None or (isinstance(v, str) and len(v) <= 40) for v in r.values()), "a cell is a text of 0 to 40 letters, or null")

need(AT == len(DATA), "extra lines at the end")
