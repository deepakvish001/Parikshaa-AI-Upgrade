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


n, m, k = ints(3, 0, 4 * 10**4)
need(n >= 1 and k <= n, "bad sizes")
for _ in range(m):
    u, v, w = ints(3, 0, n)
    need(1 <= u and 1 <= v and u != v and w in (0, 1), "bad rule")
seen = set()
for _ in range(k):
    x, s = line().split()
    need(1 <= int(x) <= n and x not in seen and s in ("A", "B"), "bad given paper")
    seen.add(x)

need(AT == len(DATA), "extra lines at the end")
