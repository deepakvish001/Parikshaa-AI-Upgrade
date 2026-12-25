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


n, q = ints(2, 0, 2000)
need(n <= 1000, "n too big")
for _ in range(n):
    t = line().split()
    need(t and t[0] in ("v", "p", "f", "r", "t", "b", "d"), "bad entry")
    need(len(t) == {"p": 1, "t": 1, "d": 3}.get(t[0], 2), "bad entry length")
    for x in t[1:]:
        need(-10**6 <= int(x) <= 10**6, "value out of range")
for _ in range(q):
    t = line().split()
    need(len(t) >= 3 and t[1] in ("ok", "no", "both"), "bad event")
    need(len(t) == (4 if t[1] == "both" else 3), "bad event length")
    need(1 <= int(t[0]) <= n, "bad index")
    for x in t[2:]:
        need(-10**6 <= int(x) <= 10**6, "value out of range")

need(AT == len(DATA), "extra lines at the end")
