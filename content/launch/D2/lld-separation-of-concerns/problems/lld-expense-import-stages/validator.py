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
asked = 0
good = lambda w: 1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-" for c in w)
number = lambda w, lo, hi: w.isdigit() and str(int(w)) == w and lo <= int(w) <= hi
for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("row", "most", "ban", "room", "run", "sum"), "a command")
    if name == "row":
        need(1 <= len(a) <= 6 and all(good(w) for w in a), "the words of a row")
        need(all(number(w, 0, 999999) for w in a if w.isdigit()), "a number in a row")
    elif name in ("run", "sum"):
        need(not a, "no words here")
        asked += 1
    else:
        need(len(a) == 1, "one word")
        need(name != "ban" or good(a[0]), "a category")
        need(name != "most" or number(a[0], 1, 100000), "most")
        need(name != "room" or number(a[0], 0, 2000), "room")
need(asked > 0, "nothing is imported")

need(AT == len(DATA), "extra lines at the end")
