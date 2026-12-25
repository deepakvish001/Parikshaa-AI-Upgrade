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


n, q = ints(2, 1, 10**4)
def check(v):
    need(all(abs(x) <= 10**6 for x in v[:2]) and all(0 <= x <= 10**6 for x in v[2:]), "value out of range")
for _ in range(n):
    check(ints(5, -10**6, 10**6))
for _ in range(q):
    row = ints(6, -10**6, 10**6)
    need(1 <= row[0] <= n, "bad column")
    check(row[1:])

need(AT == len(DATA), "extra lines at the end")
