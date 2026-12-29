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
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"page", "parts"} and 1 <= c["page"] <= 100, "page and parts")
    need(len(c["parts"]) <= 400 and all(1 <= len(p) <= 100 for p in c["parts"]), "at most 400 parts with 1 to 100 rows")
    rows = [row for p in c["parts"] for row in p]
    need(all(len(row) == 2 and row[0] != "" for row in rows), "a row is an order and a name")
    need(all(row[1] in ("", " ") or row[1].strip() == row[1] for row in rows), "a name with spaces around it")
    changes = [b[0] for a, b in zip(rows, rows[1:]) if a[0] != b[0]]
    need(len(set(changes) | {r[0] for r in rows[:1]}) == len(changes) + len(rows[:1]), "the rows of an order do not stand together")

need(AT == len(DATA), "extra lines at the end")
