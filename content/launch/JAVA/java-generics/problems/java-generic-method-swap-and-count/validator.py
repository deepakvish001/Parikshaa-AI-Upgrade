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
names = line().split()
need(len(names) == n and all(x.isalpha() and x.islower() and len(x) <= 10 for x in names), "bad names")
ints(n, -1000000, 1000000)
for _ in range(q):
    p = line().split()
    need(p[0] in ("swap", "count") and p[1] in ("1", "2"), "bad command")
    if p[0] == "swap":
        need(len(p) == 4 and 1 <= int(p[2]) <= n and 1 <= int(p[3]) <= n, "bad swap")
    else:
        need(len(p) == 3, "bad count")
        if p[1] == "2":
            need(abs(int(p[2])) <= 1000000, "bad number")

need(AT == len(DATA), "extra lines at the end")
