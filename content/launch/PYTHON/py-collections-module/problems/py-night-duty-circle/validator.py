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
need(n <= 10000 and 1 <= q <= 20000, "n or q is out of range")
names = line().split()
need(len(names) == n, "wrong number of names")


def good(s):
    need(1 <= len(s) <= 8 and s.isalpha() and s.islower(), "bad name")


for s in names:
    good(s)
for _ in range(q):
    part = line().split()
    need(part[0] in ("R", "D", "J", "F"), "unknown command")
    need(len(part) == (2 if part[0] in "RJ" else 1), "wrong number of words")
    if part[0] == "R":
        need(abs(int(part[1])) <= 10**9, "k out of range")
    if part[0] == "J":
        good(part[1])

need(AT == len(DATA), "extra lines at the end")
