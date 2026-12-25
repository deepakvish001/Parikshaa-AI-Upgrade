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


s, t = ints(2, 0)
need(s <= 10**9 and 1 <= t <= 30, "s or t is out of range")
for _ in range(t):
    a = list(map(int, line().split()))
    need(a and a[0] in (1, 2, 3), "bad kind")
    if a[0] == 3:
        need(len(a) == 2 and 1 <= a[1] <= 10**9, "bad restock")
        continue
    need(len(a) >= 3 and 1 <= a[1] <= 8, "bad k")
    need(len(a) == (3 if a[0] == 1 else 2 + a[1]), "bad length")
    need(all(1 <= x <= 10**9 for x in a[2:]), "value out of range")

need(AT == len(DATA), "extra lines at the end")
