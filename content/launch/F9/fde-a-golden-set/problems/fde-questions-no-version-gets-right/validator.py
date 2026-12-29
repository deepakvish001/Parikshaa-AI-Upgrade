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
    need(set(c) == {"out_after", "back_after", "runs"}, "out_after, back_after and runs")
    need(1 <= c["out_after"] <= 5 and 1 <= c["back_after"] <= 5, "1 to 5 in a row")
    need(1 <= len(c["runs"]) <= 60, "1 to 60 runs")
    for run in c["runs"]:
        need(len(run) <= 200 and all(isinstance(x, bool) for x in run.values()), "at most 200 results of true or false")
        total += len(run)
need(total <= 60000, "at most 60000 results")

need(AT == len(DATA), "extra lines at the end")
