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


q = ints(1, 2, 2001)[0]
feeds, size, late = ints(3, 0, 3600)
need(1 <= feeds <= 20 and size >= 1, "feeds or size out of range")
gone = set()
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("sale", "close") and len(w) == (4 if w[0] == "sale" else 2) and all(x.isdigit() for x in w[1:]), "a bad line")
    need(int(w[1]) < feeds and w[1] not in gone, "no such feed, or it is closed")
    if w[0] == "close":
        gone.add(w[1])
    else:
        need(1 <= int(w[2]) <= 999 and int(w[3]) <= 10**6, "route or time out of range")

need(AT == len(DATA), "extra lines at the end")
