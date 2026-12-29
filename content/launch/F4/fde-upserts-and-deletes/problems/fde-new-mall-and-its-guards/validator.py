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
t = ints(1, 1, 200)[0]
LINKS = {"client": [], "site": ["client"], "worker": ["boss"], "shift": ["site", "worker"]}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rows", "save", "delete"} and all(len(c[k]) <= 150 for k in c), "rows, save and delete")
    for r in c["rows"] + c["save"]:
        need(r["table"] in LINKS and set(r) == {"table", "id", *LINKS[r["table"]]}, "fields of a row")
        need(r["id"] not in [r[f] for f in LINKS[r["table"]]], "a row points to itself")
        need(all(r[f] is not None or f in ("boss", "worker") for f in LINKS[r["table"]]), "a link that must be there is null")
    have = {r["id"]: r["table"] for r in c["rows"]}
    need(len(have) == len(c["rows"]), "an id twice in rows")
    need(all(r[f] is None or r[f] in have for r in c["rows"] for f in LINKS[r["table"]]), "a parent is not in rows")
    batch = [r["id"] for r in c["save"]] + c["delete"]
    need(len(set(batch)) == len(batch), "an id twice in the batch")
    need(all(have.get(r["id"], r["table"]) == r["table"] for r in c["save"]), "a row changes its table")

need(AT == len(DATA), "extra lines at the end")
