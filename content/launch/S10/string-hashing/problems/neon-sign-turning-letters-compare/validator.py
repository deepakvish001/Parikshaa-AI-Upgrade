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


n, q = ints(2, 1, 10**5)
need(q <= 50000, "too many events")
s = line()
need(len(s) == n and all("a" <= c <= "z" for c in s), "bad sign")
asked = 0
for _ in range(q):
    k, x, y, z = ints(4, 1, 10**5)
    if k == 1:
        need(x <= y <= n and z <= 25, "bad turn")
    else:
        need(k == 2 and x + z - 1 <= n and y + z - 1 <= n, "bad comparison")
        asked += 1
need(asked > 0, "no comparison")

need(AT == len(DATA), "extra lines at the end")
