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
    need(set(c) == {"column", "values"}, "column and values")
    col = c["column"]
    keys = {"whole": {"kind", "digits"}, "decimal": {"kind", "digits", "places"}, "date": {"kind"}, "text": {"kind", "length"}}
    need(col["kind"] in keys and set(col) == keys[col["kind"]], "unknown type")
    need(1 <= col.get("digits", 1) <= 18 and 1 <= col.get("places", 1) <= col.get("digits", 1) and 1 <= col.get("length", 1) <= 60, "size out of range")
    need(len(c["values"]) <= 100, "at most 100 values")
    for v in c["values"]:
        need(v is None or (isinstance(v, str) and len(v) <= 30 and v == v.strip()), "a cell is null or trimmed text of at most 30 characters")

need(AT == len(DATA), "extra lines at the end")
