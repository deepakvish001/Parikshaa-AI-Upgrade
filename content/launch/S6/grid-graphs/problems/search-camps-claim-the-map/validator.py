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


n, m, k = ints(3, 1, 10**5)
need(n <= 1000 and m <= 1000 and n * m <= 10**5 and k <= 10**4, "too large")
rows = []
for _ in range(n):
    r = line()
    need(len(r) == m and set(r) <= set(".#"), "bad row")
    rows.append(r)
seen = set()
for _ in range(k):
    r, c, t = ints(3, 0, 10**9)
    need(1 <= r <= n and 1 <= c <= m and rows[r - 1][c - 1] == ".", "a camp must be on land")
    need((r, c) not in seen, "two camps on one square")
    seen.add((r, c))

need(AT == len(DATA), "extra lines at the end")
