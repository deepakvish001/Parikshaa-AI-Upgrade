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
    lines = c["lines"]
    need(set(c) == {"lines", "size"} and len(lines) <= 120 and 1 <= c["size"] <= 2000, "lines or size out of range")
    need(all(isinstance(x, str) and 1 <= len(x) <= 200 for x in lines), "1 to 200 characters in a line")
    for k, x in enumerate(lines):
        if x.startswith("|") and (k == 0 or not lines[k - 1].startswith("|")):
            need(k + 1 < len(lines) and lines[k + 1].startswith("|"), "a table has a row after its column names")

need(AT == len(DATA), "extra lines at the end")
