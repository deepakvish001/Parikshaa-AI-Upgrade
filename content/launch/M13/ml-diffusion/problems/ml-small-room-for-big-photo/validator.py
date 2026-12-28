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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    N, f, z, p, L, heads, size, room = ints(8, 1, 10 ** 12)
    total += N
    need(max(f, z, p) <= 64 and L <= 6 and heads <= 16 and size in (1, 2, 4), "a setting is out of range")
    need(sum(ints(L, 0, 4)) > 0, "at least one attention layer")
    need(total <= 6000, "the sum of N is at most 6000")
    for _ in range(N):
        ints(2, 1, 8192)

need(AT == len(DATA), "extra lines at the end")
