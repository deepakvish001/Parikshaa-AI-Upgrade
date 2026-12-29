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
total = 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rows", "findings", "limits"} and 0 <= c["rows"] <= 100000, "rows, findings and limits")
    m = c["limits"]
    need(set(m) == {"few", "reject", "same", "hold"} and 0 <= m["few"] <= 100 and 0 <= m["hold"] <= m["reject"] <= 100 and 0 <= m["same"] <= 100, "limits out of range")
    need(len(c["findings"]) <= 1000, "0 to 1000 findings")
    total += len(c["findings"])
    need(len({f["row"] for f in c["findings"]}) <= c["rows"], "more rows with findings than rows")
    for f in c["findings"]:
        need(set(f) == {"row", "level", "problem"} and f["level"] in ("error", "warning") and 2 <= f["row"] <= c["rows"] + 1, "row 2 to rows + 1, level and problem")
need(total <= 12000, "12000 findings in all")

need(AT == len(DATA), "extra lines at the end")
