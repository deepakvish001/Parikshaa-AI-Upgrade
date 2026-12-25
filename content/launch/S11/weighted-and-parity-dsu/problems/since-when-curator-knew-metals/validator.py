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


n, q = ints(2, 1, 50000)
asked = 0
for _ in range(q):
    row = line().split()
    need(len(row) in (3, 4) and row[0] in ("1", "2"), "a line is 1 a b t or 2 a b")
    need(len(row) == (4 if row[0] == "1" else 3), "wrong number of values")
    need(1 <= int(row[1]) <= n and 1 <= int(row[2]) <= n, "coin out of range")
    if row[0] == "1":
        need(row[3] in ("0", "1"), "t is 0 or 1")
    else:
        asked += 1
need(asked > 0, "there must be a question")

need(AT == len(DATA), "extra lines at the end")
