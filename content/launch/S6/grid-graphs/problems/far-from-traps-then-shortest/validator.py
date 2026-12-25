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


n, m = ints(2, 1, 100000)
need(3 <= n * m <= 10**5, "n * m is out of range")
s = e = x = 0
for _ in range(n):
    r = line()
    need(len(r) == m and set(r) <= set(".#SEX"), "bad row")
    s += r.count("S")
    e += r.count("E")
    x += r.count("X")
need(s == 1 and e == 1 and x >= 1, "need one S, one E and a trap")

need(AT == len(DATA), "extra lines at the end")
