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


q = ints(1, 2, 2000)[0]
size = {"shelf": 2, "stockof": 1, "add": 2, "sell": 2, "exchange": 3, "clear": 1, "count": 1, "receive": 2, "issue": 2, "refill": 1, "diary": 0}
asked = 0
for i in range(q):
    what, *rest = line().split(" ")
    need(what in size and len(rest) == size[what], "a command and its words")
    need(i > 0 or what == "shelf", "the first command is a shelf")
    if what == "shelf":
        need(all(w.isdigit() for w in rest) and 1 <= int(rest[0]) <= 100000 and 1 <= int(rest[1]) <= 1000, "room and least")
        continue
    asked += 1
    if what in ("add", "sell", "exchange", "receive", "issue"):
        n = rest.pop()
        need(n.isdigit() and 1 <= int(n) <= 1000, "n")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) for w in rest), "an item")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
