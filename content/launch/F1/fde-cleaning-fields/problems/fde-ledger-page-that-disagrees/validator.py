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
NUMBER = r"[0-9][0-9,]*(\.[0-9]{1,2})?( ?/-)?"
SHAPE = re.compile(r" *- *| *(-? *(₹|rs\.?)? *-? *%s|(₹|rs\.?)? *\( *(₹|rs\.?)? *-? *%s *\)) *(cr|dr)? *" % (NUMBER, NUMBER), re.I)
for _ in range(t):
    c = record()
    need(set(c) == {"opening", "rows"} and len(c["rows"]) <= 200, "opening and 0 to 200 rows")
    cells = [c["opening"]]
    for r in c["rows"]:
        need(set(r) == {"amount", "balance"}, "amount and balance")
        cells += [r["amount"], r["balance"]]
    for x in cells:
        need(SHAPE.fullmatch(x) is not None, "money written in a way the statement does not tell")
        low = x.lower().replace("/-", "")
        need(not (low.rstrip().endswith("dr") and ("(" in low or "-" in low)), "Dr with a minus sign")
        need(int(re.search("[0-9][0-9,]*", low + " 0").group().replace(",", "")) < 10 ** 9, "10^9 rupees or more")

need(AT == len(DATA), "extra lines at the end")
