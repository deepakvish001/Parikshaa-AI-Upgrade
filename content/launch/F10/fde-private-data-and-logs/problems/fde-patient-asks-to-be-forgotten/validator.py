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
from datetime import date
t = ints(1, 1, 200)[0]

def d(text):
    need(date(2020, 1, 1) <= date.fromisoformat(text) <= date(2035, 12, 31), "a date from 2020 to 2035")

for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"patient", "today", "nights", "stores", "copies", "busy"}, "the six parts")
    names = [name for name, _ in c["stores"]]
    need(1 <= len(names) <= 12 and len(set(names)) == len(names) and 1 <= c["nights"] <= 8, "stores and nights")
    d(c["today"])
    for _, records in c["stores"]:
        need(len(records) <= 12 and len({r["id"] for r in records}) == len(records), "up to 12 different records")
        for r in records:
            need(1 <= len(r["people"]) <= 4 and len(set(r["people"])) == len(r["people"]), "1 to 4 different people")
            if r["keep_until"] is not None:
                d(r["keep_until"])
    pairs = [tuple(p) for p in c["copies"]]
    need(len(pairs) <= 30 and len(set(pairs)) == len(pairs) and all(a in names and b in names for a, b in pairs), "known stores, no pair twice")
    free, rest = set(), list(names)
    while rest:
        ready = [s for s in rest if all(a in free for a, b in pairs if b == s)]
        need(ready, "no circle of copies")
        free |= set(ready)
        rest = [s for s in rest if s not in free]
    seen = set()
    for b in c["busy"]:
        need(b["store"] in names and 1 <= b["night"] <= 8 and 0 <= b["after"] <= 20 and (b["store"], b["night"]) not in seen, "busy entries")
        seen.add((b["store"], b["night"]))

need(AT == len(DATA), "extra lines at the end")
