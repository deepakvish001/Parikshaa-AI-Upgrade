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
need(q <= 2000, "q is too large")
for _ in range(q):
    p = line().split()
    need(len(p) == 3 and p[0] in "1234567", "bad line")
    k = int(p[0])
    for j, w in enumerate(p[1:]):
        if k in (3, 7):
            need(w.isalpha() and w.islower() and len(w) <= 10, "bad word")
        elif k in (2, 6) or (k == 1 and j == 0):
            need(-10**9 <= int(w) <= 10**9, "number out of range")
        else:
            x = float(w)
            need(-10000 <= x <= 10000 and x * 4 == int(x * 4), "bad paise")

need(AT == len(DATA), "extra lines at the end")
