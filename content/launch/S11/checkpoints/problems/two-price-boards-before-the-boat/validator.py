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


n = ints(1, 1, 5 * 10**4)[0]
up = []
if n > 1:
    up = ints(n - 1, 1)
    for i, u in enumerate(up):
        need(u < i + 2, f"parent of point {i + 2} must be smaller than {i + 2}")
who = line().strip()
need(len(who) == n and set(who) <= set("SHM"), "who must be n letters S, H or M")
price = ints(n, 0, 10**9)
inner = set(up)
for v in range(1, n + 1):
    need((who[v - 1] == "M") == (v not in inner), f"point {v}: M exactly for docks")
    need((price[v - 1] > 0) == (who[v - 1] == "M"), f"point {v}: only docks have a price")

need(AT == len(DATA), "extra lines at the end")
