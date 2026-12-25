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


n = ints(1, 1, 30000)[0]
total = 0
for i in range(1, n + 1):
    parts = [int(x) for x in line().split()]
    need(len(parts) >= 3, "short line")
    t, k, m = parts[:3]
    src = parts[3:]
    total += m
    need(1 <= t <= 10**6 and 0 <= k <= m and len(src) == m, "bad part")
    need(len(set(src)) == m and all(1 <= s <= n and s != i for s in src), "bad source")
need(total <= 60000, "too many sources")

need(AT == len(DATA), "extra lines at the end")
