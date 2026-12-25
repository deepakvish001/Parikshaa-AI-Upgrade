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


n, q = line().split()
n, q = int(n), int(q)
need(0 <= n <= 200 and 1 <= q <= 200, "sizes")
seen = set()
def name(x):
    need(1 <= len(x) <= 6 and x.isalpha() and x.islower(), "name")
for _ in range(n):
    a, b = line().split()
    name(a)
    need(a not in seen, "box twice")
    seen.add(a)
    need(0 <= int(b) <= 1000, "count")
splits = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("add", "low", "split"), "command")
    need(len(p) == (3 if p[0] == "add" else 2), "length")
    if p[0] == "add":
        name(p[1])
    need(1 <= int(p[-1]) <= 1000, "number")
    splits += p[0] == "split"
need(splits <= 50, "too many splits")

need(AT == len(DATA), "extra lines at the end")
