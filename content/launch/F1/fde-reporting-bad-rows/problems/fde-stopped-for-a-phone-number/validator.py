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
    need(set(c) == {"levels", "rows"} and len(c["rows"]) <= 100, "levels, and 0 to 100 rows")
    need(set(c["levels"].values()) <= {"error", "warning", "off"}, "a level is error, warning or off")
    numbers = [r["row"] for r in c["rows"]]
    need(len(numbers) == len(set(numbers)) and all(1 <= x <= 100000 for x in numbers), "row numbers are different, 1 to 100000")
    for r in c["rows"]:
        need(set(r) == {"row", "found", "agreed"}, "row, found and agreed")
        need(len(r["found"]) == len(set(r["found"])) <= 12 and len(r["agreed"]) <= 12, "0 to 12 different codes")

need(AT == len(DATA), "extra lines at the end")
