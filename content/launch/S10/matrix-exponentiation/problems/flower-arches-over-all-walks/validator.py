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


n, m, L, s, t = ints(5, 0, 10**18)
need(1 <= n <= 40, "n is 1..40")
need(m <= 400, "m is at most 400")
need(L >= 1, "L is at least 1")
need(1 <= s <= n and 1 <= t <= n, "s and t are fountains")
for _ in range(m):
    u, v, r = ints(3, 0, 40)
    need(1 <= u <= n and 1 <= v <= n, "a path joins fountains")
    need(r <= 1, "r is 0 or 1")

need(AT == len(DATA), "extra lines at the end")
