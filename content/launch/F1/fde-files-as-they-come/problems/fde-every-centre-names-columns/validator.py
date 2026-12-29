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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


def tidy(name):
    return " ".join("".join(ch if ch.isalnum() else " " for ch in name.lower()).split())


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(raw())
    need(set(c) == {"names", "header", "rows"}, "names, header and rows")
    need(1 <= len(c["names"]) <= 8 and 1 <= len(c["header"]) <= 12 and len(c["rows"]) <= 30, "too many or too few")
    owner = {}
    for field, others in c["names"].items():
        for name in [field] + others:
            need(name.isascii() and tidy(name) != "", "a plain name")
            need(owner.setdefault(tidy(name), field) == field, "a name of two fields")
    need(all(isinstance(h, str) and h.isascii() for h in c["header"]), "header cells")
    need(all(len(r) == len(c["header"]) and all(isinstance(x, str) for x in r) for r in c["rows"]), "rows")

need(AT == len(DATA), "extra lines at the end")
