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


n, m, q = ints(3, 1)
need(max(n, m, q) <= 30000, "too large")
for _ in range(n):
    ints(2, -2147483648, 2147483647)
ints(m, -2147483648, 2147483647)
for _ in range(q):
    t = line().split()
    need(t and ((t[0] == "1" and len(t) == 3) or (t[0] == "2" and len(t) == 2)), "a bad query")
    need(all(-2147483648 <= int(v) <= 2147483647 for v in t), "a value is out of range")

need(AT == len(DATA), "extra lines at the end")
