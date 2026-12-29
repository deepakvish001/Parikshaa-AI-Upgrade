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


q = ints(1, 1, 1000)[0]
tables = {}
asked = 0


def num(text, lo, hi):
    need(text.isdigit() and str(int(text)) == text and lo <= int(text) <= hi, "a number out of range")
    return int(text)


for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("table", "deal", "swap", "hand", "left", "score", "best") and len(a) >= 1, "a command")
    t = a.pop(0)
    need(t.isalnum() and t == t.lower(), "a table's name")
    if name == "table":
        p = num(a[0], 1, 6)
        need(len(a) >= p + 2, "the players and the deck")
        people = a[1:p + 1]
        need(all(x.isalpha() and x == x.lower() for x in people) and len(set(people)) == p, "different names")
        c = num(a[p + 1], 0, 104)
        cards = a[p + 2:]
        need(len(cards) == c, "the count of the cards")
        for x in cards:
            need(len(x) >= 2 and x[-1] in "cdhs", "a suit")
            num(x[:-1], 1, 13)
        tables[t] = people
        continue
    asked += 1
    need(t in tables, "a table that was set up")
    if name in ("swap", "hand", "score"):
        need(len(a) >= 1 and a.pop(0) in tables[t], "a player of the table")
    if name in ("deal", "swap"):
        need(len(a) == 1, "one number")
        num(a[0], 1, 20 if name == "deal" else 110)
    elif name in ("hand", "left"):
        need(len(a) == 0, "nothing more")
    else:
        depth = 0
        while len(a) >= 2 and a[0] == "pairs":
            num(a[1], 1, 100)
            a = a[2:]
            depth += 1
        need(depth <= 3, "at most three pairs")
        need(a in (["suit"], ["ends"]) or (len(a) == 2 and a[0] == "pips"), "a scoring rule")
        if a[0] == "pips":
            num(a[1], 1, 1000)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
