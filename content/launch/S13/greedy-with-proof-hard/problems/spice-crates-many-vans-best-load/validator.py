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


z, n, m = ints(3, 1, 3 * 10**4)
need(z <= 30, "z is at most 30")
sizes = ints(z, 1, 10**9)
for a, b in zip(sizes, sizes[1:]):
    need(a < b and b % a == 0, "every size divides the next, larger one")
for _ in range(n):
    g, v, c = ints(3, 1, 10**6)
    need(g <= z, "g is a size number")
    need(v <= 5 * 10**4, "v is at most 5 * 10^4")
ints(m, 1, 10**9)

need(AT == len(DATA), "extra lines at the end")
