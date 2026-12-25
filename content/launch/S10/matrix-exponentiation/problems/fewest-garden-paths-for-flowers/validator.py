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


k, m, target = map(int, line().split())
need(1 <= k <= 50 and k <= m <= 3000, "k and m in range")
need(1 <= target <= 10**15, "target in range")
out = set()
for _ in range(m):
    u, v, w = map(int, line().split())
    need(1 <= u <= k and 1 <= v <= k and 0 <= w <= 10**9, "a path is out of range")
    out.add(u)
need(len(out) == k, "every plot needs a path leaving it")

need(AT == len(DATA), "extra lines at the end")
