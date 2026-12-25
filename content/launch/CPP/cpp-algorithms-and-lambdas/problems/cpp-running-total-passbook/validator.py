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


(o,) = ints(1)
need(0 <= o <= 10**12, "opening")
(n,) = ints(1)
need(0 <= n <= 20000, "n")
e = [int(t) for t in line().split()]
need(len(e) == n and all(abs(x) <= 10**9 for x in e), "entries")
(m,) = ints(1)
need(0 <= m <= 20000, "m")
b = [int(t) for t in line().split()] if m else []
need(len(b) == m and all(abs(x) <= 10**14 for x in b), "balances")

need(AT == len(DATA), "extra lines at the end")
