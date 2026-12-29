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
    """A JSON line as it is: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = record()
    need(set(c) == {"kinds", "row"}, "kinds and row")
    need(1 <= len(c["kinds"]) <= 30 and len(c["row"]) <= 40, "too many or too few columns")
    need(all(k in ("text", "count", "amount", "answer") for k in c["kinds"].values()), "an unknown kind")
    for v in c["row"].values():
        if isinstance(v, str):
            need(len(v) <= 40, "at most 40 letters")
        elif v is not None:
            need(isinstance(v, int) and not isinstance(v, bool) and 0 <= v <= 10 ** 6, "a number from 0 to 10^6")

need(AT == len(DATA), "extra lines at the end")
