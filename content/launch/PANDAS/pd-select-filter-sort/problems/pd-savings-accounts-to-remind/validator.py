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


t, = ints(1, 1, 100)
total = 0
for _ in range(t):
    h = line().split()
    need(len(h) == 4, "bad case header")
    n = int(h[0])
    need(n >= 1 and len(h[1]) <= 10 and 0 <= int(h[2]) <= 100000 and 0 <= int(h[3]) <= 2000, "bad case header")
    total += n
    seen = set()
    for _ in range(n):
        p = line().split()
        need(len(p) == 4 and p[0] not in seen and len(p[1]) <= 10, "bad row")
        need(0 <= int(p[2]) <= 100000 and 0 <= int(p[3]) <= 2000, "bad value")
        seen.add(p[0])
need(total <= 5000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
