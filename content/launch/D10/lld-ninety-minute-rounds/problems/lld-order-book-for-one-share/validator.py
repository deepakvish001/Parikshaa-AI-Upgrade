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
good = set("abcdefghijklmnopqrstuvwxyz0123456789_")
size = {"left": 1, "cancel": 1, "change": 2, "bids": 0, "asks": 0, "tape": 0}
number = lambda w: w.isdigit() and 1 <= int(w) <= 100000
said = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "share":
        need(a in (["1"], ["2"]), "share 1 or 2")
        continue
    said += 1
    if name in ("buy", "sell"):
        need(len(a) in (4, 5) and number(a[1]) and number(a[2]), "an order")
        need(a[3] in ("stay", "now", "all") if len(a) == 4 else a[3] == "least" and number(a[4]), "the terms")
    else:
        need(name in size and len(a) == size[name], "a command and its words")
        need(name != "change" or number(a[1]), "a quantity")
    need(not a or (1 <= len(a[0]) <= 12 and set(a[0]) <= good), "an id")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
