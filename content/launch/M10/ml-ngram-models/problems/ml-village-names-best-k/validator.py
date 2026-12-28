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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    m, d, q = ints(3, 0, 40000)
    need(d >= 1 and 1 <= q <= 50, "d at least 1, q from 1 to 50")
    total += m + d
    need(total <= 40000, "the sum of m + d is at most 40000")
    for _ in range(m + d):
        s = line()
        need(1 <= len(s) <= 20 and all("a" <= c <= "z" for c in s), "a name has 1 to 20 letters a to z")
    row = line().split()
    need(len(row) == q and all(0 <= float(x) <= 1000 for x in row), "q values of k")

need(AT == len(DATA), "extra lines at the end")
