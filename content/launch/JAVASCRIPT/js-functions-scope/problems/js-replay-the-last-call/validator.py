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


a = line().split()
def ok(x):
    return 1 <= len(x) <= 6 and x.isalpha() and x.islower()
need(len(a) == 2 and all(ok(x) for x in a), "bad names")
q, = ints(1, 1)
need(q <= 2000, "q is too large")
printed = 0
for _ in range(q):
    p = line().split()
    if p[0] == "rename":
        need(len(p) == 3 and p[1] in "AB" and ok(p[2]), "bad rename")
        continue
    printed += 1
    need(p[1] in ("0", "1") and p[2] in "ABN", "bad recorder or actor")
    if p[0] == "again":
        need(len(p) == 3, "bad again")
        continue
    k = int(p[3])
    need(p[0] == "call" and 1 <= k <= 6 and len(p) == 4 + k and ok(p[4]), "bad call")
    if k >= 2:
        need(p[5] == "-" or 0 <= int(p[5]) <= 999, "bad stamp")
    need(all(ok(x) for x in p[6:]), "bad extra")
need(printed >= 1, "nothing to print")

need(AT == len(DATA), "extra lines at the end")
