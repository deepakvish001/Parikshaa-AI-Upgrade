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
need(n <= 1000 and q <= 3000, "n or q is too large")
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("1", "2", "3", "4"), "bad kind")
    need(len(t) == (2 if t[0] == "2" else 3), "bad length")
    need(all(x.isdigit() for x in t), "not a number")
    need(1 <= int(t[1]) <= n, "shelf out of range")
    if t[0] in ("1", "3"):
        need(1 <= int(t[2]) <= 100000, "value out of range")
    if t[0] == "4":
        need(1 <= int(t[2]) <= n, "shelf out of range")

need(AT == len(DATA), "extra lines at the end")
