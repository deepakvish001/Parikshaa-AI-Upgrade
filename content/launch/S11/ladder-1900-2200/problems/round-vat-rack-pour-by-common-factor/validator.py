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


n, q = ints(2, 1, 10**12)
need(q <= 1500, "q")
asked = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 2, "short line")
    if parts[0] == "1":
        need(len(parts) == 3, "pour needs g and v")
        g, v = int(parts[1]), int(parts[2])
        need(1 <= g <= n and n % g == 0 and 1 <= v <= 10**9, "pour out of range")
    else:
        need(parts[0] == "2" and len(parts) == 2, "bad operation")
        need(1 <= int(parts[1]) <= n, "r out of range")
        asked += 1
need(asked >= 1, "no query")

need(AT == len(DATA), "extra lines at the end")
