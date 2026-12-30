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


q = ints(1, 1, 2000)[0]
seen = {}
for _ in range(q):
    w = line().split(" ")
    if w[0] == "move":
        need(len(w) == 5 and all(x.isalnum() for x in w), "move, id, giver, taker, amount")
        need(w[4].isdigit() and 1 <= int(w[4]) <= 10**6 and w[2] != w[3], "a bad amount, or one name twice")
        need(seen.setdefault(w[1], w) == w, "a repeat with other data")
    elif w[0] == "balance":
        need(len(w) == 2 and w[1].isalnum(), "balance and a name")
    else:
        need(w in (["crash", "before"], ["crash", "after"]), "an unknown line")

need(AT == len(DATA), "extra lines at the end")
