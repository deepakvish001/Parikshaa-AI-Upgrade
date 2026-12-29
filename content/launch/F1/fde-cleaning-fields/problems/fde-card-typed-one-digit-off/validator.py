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
import re
for _ in range(t):
    c = record()
    need(set(c) == {"known", "typed"} and len(c["known"]) <= 100 and len(c["typed"]) <= 30, "known and typed")
    need(len(set(c["known"])) == len(c["known"]), "a card twice in the list")
    for k in c["known"]:
        need(re.fullmatch("[0-9]{7}[0-9X]", k) is not None, "a card of the list has eight signs")
        need("0123456789X"[sum(int(d) * (i + 2) for i, d in enumerate(k[:7])) % 11] == k[7], "a card of the list with a wrong mark")
    for x in c["typed"]:
        need(re.fullmatch("[A-Za-z0-9 -]{0,20}", x) is not None, "a typed card")

need(AT == len(DATA), "extra lines at the end")
