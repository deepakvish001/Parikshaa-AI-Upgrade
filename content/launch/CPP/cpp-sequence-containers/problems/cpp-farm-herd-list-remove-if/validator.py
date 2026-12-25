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


n, q = ints(2, 0)
need(n <= 100000 and 1 <= q <= 300, "n or q is out of range")
for _ in range(n):
    w, b = ints(2, 0)
    need(1 <= w <= 1000 and b <= 1, "bad cow")
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("1", "2", "3", "4"), "bad kind")
    need(len(t) == {"1": 3, "2": 2, "3": 3, "4": 1}[t[0]] and all(x.isdigit() for x in t), "bad line")
    v = list(map(int, t))
    if v[0] == 1:
        need(1 <= v[1] <= 1000 and v[2] <= 1, "bad cow")
    elif v[0] == 2:
        need(1 <= v[1] <= 1000000, "bad limit")
    elif v[0] == 3:
        need(1 <= v[1] <= 100300 and 1 <= v[2] <= 1000, "bad gain")

need(AT == len(DATA), "extra lines at the end")
