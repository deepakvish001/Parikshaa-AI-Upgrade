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


q = ints(1, 1, 40000)[0]
added = 0
gone = set()
for _ in range(q):
    parts = line().split()
    need(all(p.isdigit() for p in parts) and len(parts) >= 2, "bad entry")
    row = [int(p) for p in parts]
    if row[0] == 1:
        need(len(row) == 4 and all(1 <= x <= 100000 for x in row[1:]), "bad file")
        added += 1
    elif row[0] == 2:
        need(len(row) == 2 and 1 <= row[1] <= added and row[1] not in gone, "bad removal")
        gone.add(row[1])
    else:
        need(row[0] == 3 and len(row) == 3 and all(1 <= x <= 100000 for x in row[1:]), "bad question")

need(AT == len(DATA), "extra lines at the end")
