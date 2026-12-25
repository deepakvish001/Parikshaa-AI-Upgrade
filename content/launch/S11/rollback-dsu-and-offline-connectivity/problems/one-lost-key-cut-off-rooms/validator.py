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


n, m, k, e = ints(4, 0, 35000)
need(1 <= n <= 30000, "n out of range")
need(1 <= k <= 30000, "k out of range")
need(1 <= e <= n, "e out of range")
rooms = ints(e, 1, n)
need(len(set(rooms)) == e, "stairway rooms are different")
for _ in range(m):
    u, v, c = ints(3, 0, 30000)
    need(1 <= u <= n and 1 <= v <= n, "room out of range")
    need(c <= k, "key out of range")

need(AT == len(DATA), "extra lines at the end")
