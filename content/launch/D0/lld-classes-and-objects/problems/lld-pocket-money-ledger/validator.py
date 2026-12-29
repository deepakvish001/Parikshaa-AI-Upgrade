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


import re
q = ints(1, 1, 1000)[0]
size = {"open": 2, "earn": 3, "spend": 3, "send": 3, "balance": 1, "history": 1, "label": 2, "read": 1}
known, asked = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]+", w) for w in a), "a word")
    if name == "open":
        need(a[0] not in known, "an id used twice")
        known.add(a[0])
    need(a[0] in known and (name != "send" or a[1] in known), "a ledger that was not opened")
    if name in ("earn", "spend", "send"):
        amount = a[2] if name == "send" else a[1]
        need(amount.isdigit() and 1 <= int(amount) <= 10000, "an amount out of range")
    asked += name not in ("open", "earn", "label")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
