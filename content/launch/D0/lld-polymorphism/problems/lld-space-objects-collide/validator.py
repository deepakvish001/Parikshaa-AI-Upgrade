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
known, asked = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(a and all(w and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in a), "names of small letters")
    if name in ("rock", "ship", "mine"):
        need(len(a) == 2 and a[1].isdigit() and str(int(a[1])) == a[1] and 1 <= int(a[1]) <= 1000000, "a life from 1 to 1000000")
        known.add(a[0])
    elif name == "cloud":
        need(len(a) == 1, "a cloud has only a name")
        known.add(a[0])
    else:
        need((name == "life" and len(a) == 1) or (name == "meet" and len(a) == 2 and a[0] != a[1]), "a command")
        need(all(w in known for w in a), "an object that exists")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
