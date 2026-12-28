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
    n, d, m = ints(3, 1, 100000)
    need(d <= 8 and m <= 8, "d and m are at most 8")
    total += n * (2 * d + m)
    s = ints(n, 0, 1)
    need(s[0] == 1, "the first place starts a talk")
    for wide, top in ((d, 5), (d, 5), (m, 10)):
        for _ in range(n):
            row = line().split()
            need(len(row) == wide and all(abs(float(x)) <= top for x in row), "a row has the wrong length or a number too large")
need(total <= 350000, "the sum of n(2d + m) is at most 350000")

need(AT == len(DATA), "extra lines at the end")
