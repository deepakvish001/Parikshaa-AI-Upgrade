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


n, q = ints(2, 1, 30000)
up = ints(n - 1, 1) if n > 1 else line().split()
for i, p in enumerate(up if n > 1 else []):
    need(p < i + 2, "parent must be smaller")
s = ints(n, 1, n)
need(len(set(s)) == n, "serial numbers must differ")
asked = False
for i in range(q):
    k, u, v = ints(3, 0, 30000)
    need(u <= n and v <= n, "station out of range")
    need(k in (1, 2) and u >= 1, "bad event")
    need(v >= 1 if k == 1 else v == 0, "bad third number")
    asked = asked or k == 2
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
