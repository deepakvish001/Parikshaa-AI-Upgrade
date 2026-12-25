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
tm = tb = 0
for _ in range(t):
    m, b = ints(2, 0, 1000)
    need(m >= 1, "no slip")
    tm += m
    tb += b
    seen = set()
    for _ in range(m):
        s, k = ints(2, 1, 1000000)
        need(s not in seen, "slip repeats")
        seen.add(s)
    keys = set()
    for _ in range(b):
        x = line().split()
        need(len(x) == 3 and x[0].isdigit() and x[2].isdigit() and x[1].isalpha(), "bad book line")
        need(1 <= int(x[0]) <= 1000000 and 1 <= int(x[2]) <= 500, "book out of range")
        need(x[0] not in keys, "book repeats")
        keys.add(x[0])
need(tm <= 6000 and tb <= 6000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
