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


n, q = ints(2, 1, 20000)
a = ints(3, -1000, 1000)
need(any(a), "the wall facing must not be zero")
w = ints(6, -10**4, 10**4)
need(any(w[3:]) and all(abs(v) <= 1000 for v in w[3:]), "bad wire direction")
for _ in range(n):
    ints(3, -10**4, 10**4)
for _ in range(q):
    row = line().split()
    need(row and row[0] in ("1", "2"), "bad question type")
    need(len(row) == (3 if row[0] == "1" else 2), "bad question length")
    if row[0] == "1":
        need(abs(int(row[1])) <= 3 * 10**7, "d out of range")
    need(0 <= int(row[-1]) <= 30000, "r out of range")

need(AT == len(DATA), "extra lines at the end")
