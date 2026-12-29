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
total = 0
for _ in range(ints(1, 1, 200)[0]):
    layers = json.loads(line())
    need(1 <= len(layers) <= 5, "1 to 5 layers")
    calls = 1
    for x in layers:
        need(set(x) == {"name", "tries", "timeout", "wait"}, "name, tries, timeout and wait")
        need(1 <= x["tries"] <= 10 and 1 <= x["timeout"] <= 120 and 0 <= x["wait"] <= 60, "tries, timeout or wait out of range")
        calls *= x["tries"]
    need(calls <= 5000, "more than 5000 calls at the courier")
    total += calls
need(total <= 200000, "more than 200000 calls in all")

need(AT == len(DATA), "extra lines at the end")
