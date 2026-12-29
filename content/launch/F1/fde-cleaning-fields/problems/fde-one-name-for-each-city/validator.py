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

def plain(s):
    need(len(s) <= 40 and s.isascii(), "at most 40 English letters, digits and signs")
    return "".join(ch for ch in s.lower().replace("&", "and") if ch.isalnum())


for _ in range(t):
    c = record()
    need(set(c) == {"book", "rows"} and set(c["book"]) == {"states", "cities"}, "book and rows")
    states, cities = c["book"]["states"], c["book"]["cities"]
    need(1 <= len(states) <= 36 and 1 <= len(cities) <= 60 and len(c["rows"]) <= 100, "a size out of range")
    owner = {}
    for name, others in states.items():
        for s in [name, *others]:
            need(plain(s) != "" and owner.setdefault(plain(s), name) == name, "a spelling of two states")
    seen = {}
    for i, x in enumerate(cities):
        need(set(x) == {"name", "state", "also"} and x["state"] in states, "a city needs a state of the book")
        for s in [x["name"], *x["also"]]:
            need(plain(s) != "" and seen.setdefault((plain(s), x["state"]), i) == i, "two cities of one state with one spelling")
    for r in c["rows"]:
        need(set(r) == {"city", "state"}, "city and state")
        plain(r["city"]), plain(r["state"])

need(AT == len(DATA), "extra lines at the end")
