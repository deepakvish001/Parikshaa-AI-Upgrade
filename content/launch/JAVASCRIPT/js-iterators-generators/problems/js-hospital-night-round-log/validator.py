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
need(n <= 1000 and q <= 5000, "n or q is too large")
need(len(line().split()) == n, "bed count")
other = False
for _ in range(q):
    p = line().split()
    need(len(p) in (1, 2) and p[0] in ("next", "stop", "alarm", "new"), "bad command")
    need((len(p) == 2) == (p[0] in ("stop", "alarm")), "bad argument")
    other = other or p[0] != "new"
need(other, "only new")

need(AT == len(DATA), "extra lines at the end")
