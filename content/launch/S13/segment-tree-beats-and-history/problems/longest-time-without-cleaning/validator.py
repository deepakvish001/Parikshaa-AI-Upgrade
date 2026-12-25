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
need(n <= 450000 and q <= 16000, "n or q is too large")
s = line().strip()
need(len(s) == n and s.isascii() and s.isdigit(), "the second line must have n digits")
now, asked = 0, 0
for _ in range(q):
    kind, t, l, r = ints(4)
    need(kind in (1, 2), "an event is 1 t l r or 2 t l r")
    need(now <= t <= 10**9, "the minutes must not go down")
    need(1 <= l <= r <= n, "1 <= l <= r <= n does not hold")
    now = t
    asked += kind == 2
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
