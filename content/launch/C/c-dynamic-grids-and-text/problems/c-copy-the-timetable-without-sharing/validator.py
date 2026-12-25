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
need(1 <= n <= 1000 and q <= 3000, "n or q is out of range")
for _ in range(n):
    w = line()
    need(1 <= len(w) <= 100 and w.isalpha() and w.islower(), "bad row")
for _ in range(q):
    p = line().split()
    need(len(p) >= 3 and p[0] in ("set", "old", "swap", "cut"), "unknown change")
    need(len(p) == (4 if p[0] in ("set", "old") else 3), "wrong number of words")
    need(1 <= int(p[1]) <= n, "bad row number")
    need(1 <= int(p[2]) <= (n if p[0] == "swap" else 100), "bad second number")
    if len(p) == 4:
        need(len(p[3]) == 1 and p[3].islower(), "bad letter")

need(AT == len(DATA), "extra lines at the end")
