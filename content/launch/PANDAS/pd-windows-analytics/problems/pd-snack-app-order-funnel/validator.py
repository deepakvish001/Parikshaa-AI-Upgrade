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


t = ints(1, 1, 100)[0]
su = se = 0
for _ in range(t):
    u, e, w = ints(3, 0, 1000000)
    need(u >= 1 and w >= 1, "bad u or w")
    su += u
    se += e
    seen = set()
    for _ in range(u):
        p = line().split()
        need(len(p) == 2 and all(x.isalpha() and x.islower() and len(x) <= 8 for x in p) and p[0] not in seen, "bad user row")
        seen.add(p[0])
    for _ in range(e):
        p = line().split()
        need(len(p) == 3 and p[0] in seen and 0 <= int(p[1]) <= 1000000 and p[2] in ("view", "cart", "pay"), "bad event")
need(su <= 10000 and se <= 10000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
