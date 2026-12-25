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
need(n <= 60000 and q <= 60000, "n or q is too large")
reads = 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("e", "h", "s", "t"), "unknown command")
    need(len(p) == {"e": 3, "h": 3, "s": 2, "t": 1}[p[0]], "bad command")
    if p[0] != "t":
        need(p[1].isdigit() and 1 <= int(p[1]) <= n, "bad bed")
    if p[0] == "e":
        need(p[2] in ("b", "a", "x", "d", "c"), "bad event")
    if p[0] == "h":
        need(p[2].isdigit() and 1 <= int(p[2]) <= 100000, "bad hours")
    reads += p[0] in ("s", "t")
need(reads >= 1, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
