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


def line():
    """The next line as it stands: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"before", "now"}, "before and now")
    for sheet in (c["before"], c["now"]):
        need(len(sheet) <= 40, "at most 40 columns")
        for col in sheet:
            need(set(col) == {"name", "type"} and col["name"].strip() != "", "a column has a name and a type")
            need(col["type"] in ("whole", "decimal", "text", "date", "yesno", "empty"), "unknown type")
    seen = [" ".join(col["name"].split()).lower() for col in c["before"]]
    need(len(seen) == len(set(seen)), "a name twice in before")

need(AT == len(DATA), "extra lines at the end")
