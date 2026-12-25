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
need(1 <= n <= 200 and q <= 2000, "n or q is out of range")
for _ in range(n):
    s = line()
    need(s.isalpha() and s.islower() and len(s) <= 10, "bad name")
for _ in range(q):
    p = line().split()
    need(p[0] in ("E", "R", "O", "D", "B") and len(p) == (3 if p[0] == "O" else 2), "bad operation")
    if p[0] != "R":
        need(1 <= int(p[1]) <= n, "bad student")
    if p[0] in ("R", "O"):
        need(0 <= int(p[-1]) <= 1000, "bad rate")

need(AT == len(DATA), "extra lines at the end")
