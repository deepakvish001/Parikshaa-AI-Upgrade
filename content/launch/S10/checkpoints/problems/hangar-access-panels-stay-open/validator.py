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


n, m = ints(2, 1)
need(n <= 18 and m <= 10**4, "n or m too large")
ints(n, 1, 10**4)
for _ in range(m):
    parts = line().split()
    need(len(parts) >= 3, "short panel line")
    w, k = int(parts[0]), int(parts[1])
    need(1 <= w <= 10**4 and 1 <= k <= n and len(parts) == k + 2, "bad panel")
    ids = [int(x) for x in parts[2:]]
    need(len(set(ids)) == k and all(1 <= x <= n for x in ids), "bad check numbers")

need(AT == len(DATA), "extra lines at the end")
