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


t, = ints(1, 1, 100)
sp = sr = 0
for _ in range(t):
    p, r = ints(2, 1, 2000)
    sp += p
    sr += r
    seen = set()
    for _ in range(p):
        a = line().split()
        need(len(a) == 3 and a[0].isdigit() and a[2].isdigit(), "bad parcel")
        need(1 <= int(a[0]) <= 1000000 and a[0] not in seen, "parcel number")
        need(a[1].isalpha() and a[1].islower() and len(a[1]) <= 10, "city")
        need(1 <= int(a[2]) <= 1000, "weight")
        seen.add(a[0])
    for _ in range(r):
        a = line().split()
        need(len(a) == 2 and a[0].isdigit() and 1 <= int(a[0]) <= 1000000, "train")
        need(a[1].isalpha() and a[1].islower() and len(a[1]) <= 10, "city")
need(sp <= 10000 and sr <= 10000, "sum too large")

need(AT == len(DATA), "extra lines at the end")
