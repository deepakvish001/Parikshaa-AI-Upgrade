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
FIELDS = {"place", "permit", "valid_till", "cycles", "allowed", "open"}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"export", "master", "sent", "cards", "trouble"} and len(c["export"]) <= 20000, "export, master, sent, cards and trouble")
    need(1 <= len(c["master"]) <= 60 and len({m["id"] for m in c["master"]}) == len(c["master"]), "1 to 60 records with different ids")
    for m in c["master"]:
        need(set(m) == {"id", "place", "permit", "allowed"} and 0 <= m["allowed"] <= 999, "a record is wrong")
    need(len(c["sent"]) <= 65 and all(set(r) <= FIELDS for r in c["sent"].values()), "sent has only the six fields")
    need(all(set(r) == FIELDS | {"version"} and r["version"] >= 1 for r in c["cards"].values()), "a card has the six fields and a version from 1")
    for todo in c["trouble"].values():
        need(len(todo) <= 10, "at most 10 entries of trouble")
        need(all(x in ("ok", "lost", "late") if isinstance(x, str) else set(x) <= FIELDS for x in todo), "ok, lost, late or a change")

need(AT == len(DATA), "extra lines at the end")
