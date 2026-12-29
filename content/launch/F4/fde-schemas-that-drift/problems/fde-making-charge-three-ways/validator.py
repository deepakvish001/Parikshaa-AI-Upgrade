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
    need(set(c) == {"mapping", "row"}, "mapping and row")
    need(1 <= len(c["mapping"]) <= 12 and len(c["row"]) <= 15, "too many fields or columns")
    need(len({f["to"] for f in c["mapping"]}) == len(c["mapping"]), "a field twice")
    need(all(v is None or isinstance(v, str) for v in c["row"].values()), "a cell is text or null")
    for f in c["mapping"]:
        need({"to", "choices"} <= set(f) <= {"to", "choices", "default"} and len(f["choices"]) <= 6, "to, choices and perhaps default")
        for ch in f["choices"]:
            need(("take" in ch) != ("value" in ch) and set(ch) <= {"take", "value", "when"}, "take or value")
            need(len(ch.get("when", [])) <= 4, "at most 4 conditions")
            for x in ch.get("when", []):
                need(set(x) in ({"column", "is"}, {"column", "filled"}), "is or filled")
                need("filled" not in x or isinstance(x["filled"], bool), "filled is true or false")
                need("is" not in x or (len(x["is"]) > 0 and all(isinstance(s, str) and s.strip() for s in x["is"])), "is holds texts")

need(AT == len(DATA), "extra lines at the end")
