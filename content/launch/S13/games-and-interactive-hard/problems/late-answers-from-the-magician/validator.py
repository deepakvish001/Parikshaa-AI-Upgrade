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


n, d, q, x = ints(4, 0, 10**18)
need(n >= 1, "n is at least 1")
need(1 <= d <= 20, "d is from 1 to 20")
need(x <= n, "x is at most n")
f = [1] * (d + 1)
while f[-1] < n:
    f.append(f[-1] + f[-1 - d])
need(q == (len(f) - 1 if n > 1 else 0), "q must be the smallest limit that is enough")

need(AT == len(DATA), "extra lines at the end")
