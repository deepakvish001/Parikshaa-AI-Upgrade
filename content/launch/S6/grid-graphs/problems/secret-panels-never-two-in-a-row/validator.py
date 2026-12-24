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


n, m, k = ints(3, 0, 20000)
need(n >= 1 and m >= 1 and 2 <= n * m <= 2 * 10**4 and k <= 10, "bad sizes")
s = e = 0
for _ in range(n):
    r = line()
    need(len(r) == m and set(r) <= set(".#SE"), "bad row")
    s += r.count("S")
    e += r.count("E")
need(s == 1 and e == 1, "there must be one S and one E")

need(AT == len(DATA), "extra lines at the end")
