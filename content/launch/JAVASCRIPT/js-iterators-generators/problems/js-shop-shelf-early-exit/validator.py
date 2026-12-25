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
need(n <= 1000 and q <= 2000, "n or q is too large")
ints(n, 1, 1000)
for _ in range(q):
    p = line().split()
    need(p[0] in ("take", "first", "bad", "all", "hand", "two"), "bad command")
    if p[0] == "all":
        need(len(p) == 1, "bad argument")
        continue
    k = int(p[1])
    lo, hi = {"take": (1, 1001), "first": (0, 3), "bad": (1, 1000), "hand": (0, 1001), "two": (0, 1001)}[p[0]]
    need(len(p) == 2 and lo <= k <= hi, "bad argument")

need(AT == len(DATA), "extra lines at the end")
