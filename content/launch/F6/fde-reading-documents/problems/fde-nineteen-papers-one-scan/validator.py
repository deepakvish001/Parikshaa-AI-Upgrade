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


def row():
    """A line as it is: inside the JSON, spaces side by side are wanted."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(row())
    need(set(c) == {"titles", "pages"}, "titles and pages")
    need(1 <= len(c["titles"]) <= 6 and len(c["pages"]) <= 40, "1 to 6 kinds, at most 40 pages")
    every = [p for ps in c["titles"].values() for p in ps]
    need(all(1 <= len(ps) <= 4 for ps in c["titles"].values()) and len(set(every)) == len(every), "1 to 4 phrases, none twice")
    need(all(1 <= len(p) <= 40 and p == " ".join(p.split()) and all(x == " " or (x.isalnum() and x == x.lower()) for x in p) for p in every), "a phrase is small letters, digits and single spaces")
    need(all(len(p) <= 12 and all(len(x) <= 80 for x in p) for p in c["pages"]), "at most 12 lines of 80 characters")

need(AT == len(DATA), "extra lines at the end")
