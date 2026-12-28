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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    d, m, q = ints(3, 1, 20000)
    need(m <= 10 and q <= 400, "m is at most 10 and q at most 400")
    asked = 0
    for _ in range(q):
        row = line().split()
        need(len(row) > 0 and row[0] in ("P", "W", "B"), "an event is P, W or B")
        need(len(row) == 1 + (2 * d if row[0] == "P" else d), "the right count of numbers in an event")
        need(all(-999 <= int(v) <= 999 for v in row[1:]), "entries from -999 to 999")
        asked += row[0] != "P"
        total += len(row) - 1
    need(asked > 0, "at least one question in a case")
need(total <= 330000, "at most 330000 numbers in all")

need(AT == len(DATA), "extra lines at the end")
