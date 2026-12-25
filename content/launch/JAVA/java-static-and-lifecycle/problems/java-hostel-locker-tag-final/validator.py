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


q, = ints(1, 1)
need(q <= 2000, "q is too large")
sizes = []
for _ in range(q):
    p = line().split()
    if p[0] == "make":
        k = int(p[2])
        need(1 <= k <= 8 and len(p) == 3 + k and p[1].isalpha() and p[1].islower() and len(p[1]) <= 10, "bad make")
        need(all(-10**9 <= int(x) <= 10**9 for x in p[3:]), "code out of range")
        sizes.append(k)
    elif p[0] == "fix":
        need(len(p) == 4, "bad fix")
        t, i, v = map(int, p[1:])
        need(1 <= t <= len(sizes) and 0 <= i < sizes[t - 1] and -10**9 <= v <= 10**9, "fix out of range")
        sizes.append(sizes[t - 1])
    else:
        need(p[0] == "show" and len(p) == 2 and 1 <= int(p[1]) <= len(sizes), "bad show")

need(AT == len(DATA), "extra lines at the end")
