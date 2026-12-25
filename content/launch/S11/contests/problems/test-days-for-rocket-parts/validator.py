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


n, days, a, s = ints(4, 0, 150)
need(1 <= n <= 40, "n")
need(1 <= days <= 25, "K")
for i in range(n):
    ints(days, 0, 10**6)
for i in range(a):
    x, y, g = ints(3, 0, 40)
    need(1 <= x <= n and 1 <= y <= n and x != y, "a rule names two different parts")
    need(g <= days, "g")
for i in range(s):
    u, v, w = ints(3, 0, 10**6)
    need(1 <= u <= n and 1 <= v <= n and u != v, "a share names two different parts")

need(AT == len(DATA), "extra lines at the end")
