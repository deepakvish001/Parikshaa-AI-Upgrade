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
import re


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
    need(len(c["mapping"]) <= 20 and len(c["row"]) <= 25, "too many rules or columns")
    need(len({r["to"] for r in c["mapping"]}) == len(c["mapping"]), "a field twice")
    need(all(isinstance(v, str) for v in c["row"].values()), "a cell is text")
    for r in c["mapping"]:
        need(set(r) == {"to", "from", "steps"} and len(r["steps"]) <= 6, "to, from and at most 6 steps")
        text = c["row"].get(r["from"], "")
        for i, s in enumerate(r["steps"]):
            if s in ("grams", "rupees"):
                need(i == len(r["steps"]) - 1, "grams and rupees come last")
                shape = r"[0-9]+(\.[0-9]{1,3})?" if s == "grams" else r"[0-9]+(,[0-9]+)*(\.[0-9]{1,2})?"
                need(text == "" or re.fullmatch(shape, text), "not a good number")
                need(text == "" or float(text.replace(",", "")) < 10000000, "too large")
            elif s == "trim":
                text = text.strip()
            elif s == "upper":
                text = text.upper()
            else:
                need(isinstance(s, dict) and set(s) == {"swap"}, "unknown step")
                text = s["swap"].get(text, text) if text else text

need(AT == len(DATA), "extra lines at the end")
