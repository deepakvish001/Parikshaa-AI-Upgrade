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


q = int(line())
need(1 <= q <= 2000, "q")
def low(s):
    return 1 <= len(s) <= 8 and s.isascii() and s.isalpha() and s.islower()
for _ in range(q):
    p = line().split()
    k, d = int(p[0]), int(p[1])
    need(1 <= d <= k <= 8, "k d")
    need(len(p) == 5 + k, "length")
    need(p[2] in ("ok", "route", "bug"), "kind")
    need(low(p[3]) and all(low(s) for s in p[5:]), "word")
    need(p[4] in ("-", "e") or (p[4].isdigit() and int(p[4]) <= 999), "code")

need(AT == len(DATA), "extra lines at the end")
