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


t, q = ints(2, 1)
need(t <= 20 and q <= 300, "t or q is too large")
for _ in range(t):
    p = line().split()
    need(int(p[0]) <= 5 and len(p) == int(p[0]) + 1, "bad club")
made = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("add", "show") and len(p) == (4 if p[0] == "add" else 3), "bad command")
    need(0 <= int(p[1]) <= made and 1 <= int(p[2]) <= t, "version or club out of range")
    made += p[0] == "add"

need(AT == len(DATA), "extra lines at the end")
