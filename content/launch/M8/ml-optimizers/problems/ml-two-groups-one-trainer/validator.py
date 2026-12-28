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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    p, T, r = ints(3, 1, 40)
    need(p <= 12 and r <= 6, "p is at most 12 and r at most 6")
    for _ in range(r):
        a = line().split()
        need(len(a) == 5 and a[0] in ("dim", "start", "end"), "a rule has five parts")
        need(a[0] != "dim" or a[1] in ("1", "2", "3", "4"), "a dim rule names 1 to 4 axes")
        need(all(0 <= float(x) <= 1 for x in a[2:]) and float(a[4]) < 1, "rate, decay and beta")
    f = line().split()
    need(len(f) == T and all(0 <= float(x) <= 1 for x in f), "T factors from 0 to 1")
    for _ in range(p):
        a = line().split()
        need(len(a) >= 3 and 1 <= int(a[1]) <= 4 and len(a) == 2 + int(a[1]), "a name, the axes and the shape")
        size = 1
        for x in a[2:]:
            need(int(x) >= 1, "a side is at least 1")
            size *= int(x)
        for _ in range(T + 1):
            row = line().split()
            need(len(row) == size and all(-100 <= float(x) <= 100 for x in row), "one number a weight, from -100 to 100")
            total += size
need(total <= 60000, "at most 60000 numbers")

need(AT == len(DATA), "extra lines at the end")
