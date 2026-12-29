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
def word(w):
    return 1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w)
for _ in range(q):
    name, *a = line().split(" ")
    if name == "sale":
        need(len(a) == 2 and word(a[0]) and a[1].isdigit() and 1 <= int(a[1]) <= 10000, "a sale")
    elif name == "class":
        need(1 <= len(a) <= 8 and len(set(a)) == len(a) and all(word(w) for w in a), "a class")
    elif name in ("present", "join"):
        need(len(a) == 1 and word(a[0]), "a name")
    else:
        need(name == "print" and len(a) == 1 and a[0] in ("sales", "absent", "visits"), "a command")
        asked += 1
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
