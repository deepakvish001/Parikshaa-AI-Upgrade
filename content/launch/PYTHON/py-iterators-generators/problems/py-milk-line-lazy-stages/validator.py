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


n, s, m = ints(3, 1)
need(n <= 100000 and s <= 5 and m <= 50000, "header")
ints(n, 0, 1000)
for _ in range(s):
    p = line().split()
    need(len(p) == 2 and p[0] in ("add", "over", "every", "first"), "station")
    need((1 if p[0] == "every" else 0) <= int(p[1]) <= 1000, "x")

need(AT == len(DATA), "extra lines at the end")
