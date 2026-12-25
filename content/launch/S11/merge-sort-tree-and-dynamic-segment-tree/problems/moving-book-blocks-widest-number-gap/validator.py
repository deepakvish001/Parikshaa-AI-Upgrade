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


n, s, q = ints(3, 1, 25000)
need(2 <= s <= 100 and q <= 20000, "bad sizes")
seen = set()
for _ in range(n):
    room, x = ints(2, 1, 10**9)
    need(room <= s and x not in seen, "bad book")
    seen.add(x)
for _ in range(q):
    u, v, a, b = ints(4, 1, 10**9)
    need(u <= s and v <= s and u != v and a <= b, "bad move")

need(AT == len(DATA), "extra lines at the end")
