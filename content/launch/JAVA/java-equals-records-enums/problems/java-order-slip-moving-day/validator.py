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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
book = set()
slips = []
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3", "4"), "bad request")
    need(len(p) == {"1": 4, "2": 3, "3": 3, "4": 2}[p[0]], "wrong length")
    if p[0] in ("1", "3"):
        need(1 <= len(p[1]) <= 6 and p[1].isalpha() and p[1].islower(), "bad name")
        need(1 <= int(p[2]) <= 1000000, "bad day")
        if p[0] == "1":
            need(1 <= int(p[3]) <= 100000, "bad amount")
            if (p[1], int(p[2])) not in book:
                book.add((p[1], int(p[2])))
                slips.append([p[1], int(p[2])])
    else:
        s = int(p[1])
        need(1 <= s <= len(slips), "no such order")
        if p[0] == "2":
            d = int(p[2])
            need(1 <= d <= 1000000, "bad day")
            n, old = slips[s - 1]
            if (n, d) not in book:
                book.discard((n, old))
                book.add((n, d))
                slips[s - 1][1] = d

need(AT == len(DATA), "extra lines at the end")
