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


n, k, d, T, b = ints(5, 0, 10**9)
need(1 <= k <= n <= 10**5 and 1 <= d <= T and b <= 30000, "bad first line")
seen = {}
for _ in range(b):
    p, a, e = ints(3, 0, 10**9)
    need(1 <= p <= n and a < e <= T, "bad busy time")
    seen.setdefault(p, []).append((a, e))
for v in seen.values():
    v.sort()
    need(all(x[1] <= y[0] for x, y in zip(v, v[1:])), "overlap for one player")

need(AT == len(DATA), "extra lines at the end")
