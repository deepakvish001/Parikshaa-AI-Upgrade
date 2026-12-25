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


c, q = ints(2, 1)
need(c <= 5 and q <= 60, "c or q is too large")
size, porters, loaders = 0, 0, 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("P", "T") and len(p) == (3 if p[0] == "P" else 2), "bad line")
    need(all(x.isdigit() for x in p[1:]), "bad number")
    m = int(p[1])
    need(1 <= m <= 8, "bad m")
    if p[0] == "P":
        need(porters == 0 and 1 <= int(p[2]) <= 100, "bad porter turn")
        direct = min(loaders, m)
        fit = min(m - direct, c - size)
        loaders -= direct
        size += fit
        porters = m - direct - fit
    else:
        need(loaders == 0, "bad loader turn")
        served = min(m, size + porters)
        freed = min(porters, served)
        size += freed - served
        porters -= freed
        loaders = m - served

need(AT == len(DATA), "extra lines at the end")
