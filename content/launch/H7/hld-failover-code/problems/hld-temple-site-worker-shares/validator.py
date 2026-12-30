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


q = ints(1, 3, 3000)[0]
total, s = ints(2, 1, 200)
need(s <= 8 and q >= s + 2, "at most 8 services, and at least one line after them")
names, held = set(), 0
for _ in range(s):
    w = line().split(" ")
    need(len(w) == 4 and w[0].isalnum() and w[0] not in names and all(x.isdigit() for x in w[1:]), "a new service and three numbers")
    names.add(w[0])
    keep, most, places = [int(x) for x in w[1:]]
    need(keep <= most <= total and most >= 1 and places <= 100, "keep, most or line out of range")
    held += keep
need(held <= total, "more workers held than there are")
seen, over = set(), set()
for _ in range(q - 1 - s):
    w = line().split(" ")
    if w[0] == "new":
        need(len(w) == 3 and w[1].isalnum() and w[1] not in seen and w[2] in names, "a new page of a known service")
        seen.add(w[1])
    else:
        need(w[0] == "end" and len(w) == 2 and w[1] in seen and w[1] not in over, "the end of a page that came")
        over.add(w[1])

need(AT == len(DATA), "extra lines at the end")
