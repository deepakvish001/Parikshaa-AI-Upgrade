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
    need(set(c) == {"top", "museum", "closed", "copy"}, "top, museum, closed and copy")
    need(1 <= c["top"] <= 10**6 and len(c["museum"]) + len(c["closed"]) <= 400 and len(c["copy"]) <= 450, "sizes")
    both = c["museum"] + c["closed"]
    need(len(set(both)) == len(both) and all(1 <= no <= c["top"] for no in both), "the museum's numbers")
    copy = {row["no"] for row in c["copy"]}
    need(copy <= set(c["museum"]), "the copy has open records of the museum only")
    need(len(both) - len(copy) <= 40, "at most 40 missing")

need(AT == len(DATA), "extra lines at the end")
