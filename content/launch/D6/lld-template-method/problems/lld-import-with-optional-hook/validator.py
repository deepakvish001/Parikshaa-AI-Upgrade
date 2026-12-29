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
allowed = set("abcdefghijklmnopqrstuvwxyz0123456789=")
for _ in range(q):
    row = line().split(" ")
    need(len(row) >= 3 and row[0] in ("plain", "pair", "first", "tagged", "once"), "a kind, a number and rows")
    need(row[1].isdigit() and 1 <= int(row[1]) <= 8 and len(row) == 2 + int(row[1]), "the number of rows")
    need(all(1 <= len(r) <= 9 and set(r) <= allowed for r in row[2:]), "a row")

need(AT == len(DATA), "extra lines at the end")
