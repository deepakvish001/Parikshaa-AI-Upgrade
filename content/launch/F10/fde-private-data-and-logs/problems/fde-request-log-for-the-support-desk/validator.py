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

def size(v, depth):
    need(depth <= 12, "at most 12 levels")
    if isinstance(v, dict):
        return sum(1 + size(x, depth + 1) for x in v.values())
    if isinstance(v, list):
        return sum(1 + size(x, depth + 1) for x in v)
    need(v is None or isinstance(v, (bool, int, str)), "no fractions")
    return 0

t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"hide", "tail", "record"} and isinstance(c["record"], dict), "hide, tail and record")
    names = c["hide"] + c["tail"]
    need(len(set(names)) == len(names) and all(k == k.lower() for k in names), "names in small letters, no repeats")
    need(size(c["record"], 0) <= 200, "at most 200 places")

need(AT == len(DATA), "extra lines at the end")
