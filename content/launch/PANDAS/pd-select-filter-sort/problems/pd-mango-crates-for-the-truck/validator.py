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


t, = ints(1, 1, 150)
total = 0
for _ in range(t):
    n, low, high = ints(3, 0, 5000)
    need(n >= 1 and low < high <= 100, "bad case header")
    total += n
    w = line().split()
    s = line().split()
    need(1 <= int(w[0]) <= 6 and int(w[0]) == len(w) - 1, "bad wanted list")
    need(0 <= int(s[0]) <= 6 and int(s[0]) == len(s) - 1, "bad sprayed list")
    seen = set()
    for _ in range(n):
        p = line().split()
        need(len(p) == 4 and p[0] not in seen and 0 <= int(p[3]) <= 100, "bad row")
        need(len(p[1]) <= 10 and len(p[2]) <= 10, "name too long")
        seen.add(p[0])
need(total <= 5000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
