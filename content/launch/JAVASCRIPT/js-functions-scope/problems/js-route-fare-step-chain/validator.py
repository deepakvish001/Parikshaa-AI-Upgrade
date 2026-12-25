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


n, q = ints(2, 1)
need(n <= 500 and q <= 1000, "n or q is too large")
for _ in range(n):
    part = line().split()
    need(len(part) == 2 and part[0] in ("add", "atmost", "atleast", "round"), "a rule is wrong")
    x = int(part[1])
    low = {"add": -1000, "round": 1}.get(part[0], 0)
    need(low <= x <= 1000, "x is out of range")
for _ in range(q):
    l, r, p = ints(3, 0)
    need(1 <= l <= r + 1 <= n + 1 and p <= 100000, "a question is out of range")

need(AT == len(DATA), "extra lines at the end")
