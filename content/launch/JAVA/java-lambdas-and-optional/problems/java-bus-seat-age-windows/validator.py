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


for _ in range(2):
    lo, hi = ints(2, 0, 120)
    need(lo <= hi, "lo is above hi")
n, q = ints(2, 0)
need(n <= 1000 and 1 <= q <= 200, "n or q is out of range")
if n == 0:
    need(line() == "", "the ages line must be empty")
else:
    ints(n, 0, 120)
for _ in range(q):
    t = line().split(" ")
    if t[0] == "board":
        need(len(t) == 2 and t[1].isdigit() and int(t[1]) <= 120, "bad boarding")
    else:
        need(len(t) == 1 and t[0] in ("in", "out", "both", "any"), "bad question")

need(AT == len(DATA), "extra lines at the end")
