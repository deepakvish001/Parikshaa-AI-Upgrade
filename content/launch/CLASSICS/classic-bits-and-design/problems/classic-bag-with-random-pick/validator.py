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


q = ints(1, 1, 10**5)[0]
places, row, picks = {}, [], 0
for i in range(q):
    t, v = ints(2, 0, 10**5)
    need(1 <= t <= 3, "bad type")
    if t == 1:
        need(v >= 1, "bad code")
        mine = places.setdefault(v, [])
        row.append((v, len(mine)))
        mine.append(len(row) - 1)
    elif t == 2:
        need(v >= 1, "bad code")
        if places.get(v):
            hole = places[v].pop()
            last = row.pop()
            if hole < len(row):
                row[hole] = last
                places[last[0]][last[1]] = hole
    else:
        need(v < len(row), "r is not below the number of packets")
        picks += 1
need(picks >= 1, "no pick")

need(AT == len(DATA), "extra lines at the end")
