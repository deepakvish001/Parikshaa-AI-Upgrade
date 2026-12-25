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


n, a, b = map(int, line().split())
need(1 <= n <= 300 and 0 <= a <= 12 and 0 <= b <= 12, "n, a, b")
for i in range(1, n + 1):
    p = line().split()
    need(len(p) == 3, "parent kind text")
    need(0 <= int(p[0]) < i, "parent")
    need(p[1] in ("now", "soon", "later"), "kind")
    need(1 <= len(p[2]) <= 8 and p[2].isalpha() and p[2].islower(), "text")

need(AT == len(DATA), "extra lines at the end")
