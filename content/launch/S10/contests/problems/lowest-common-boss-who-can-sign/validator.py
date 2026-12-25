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


n, q = ints(2, 1, 30000)
ints(n, 0, 10**5)
if n > 1:
    p = ints(n - 1, 1)
else:
    need(line() == "", "no bosses when n is 1")
    p = []
for i, u in enumerate(p):
    need(u < i + 2, f"the boss of agent {i + 2} must be smaller than {i + 2}")
for _ in range(q):
    a, b, x = ints(3, 0, 10**5)
    need(1 <= a <= n and 1 <= b <= n, "a and b are agents")

need(AT == len(DATA), "extra lines at the end")
