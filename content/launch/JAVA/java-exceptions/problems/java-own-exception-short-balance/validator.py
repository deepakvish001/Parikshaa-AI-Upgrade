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


q = ints(1, 1)[0]
need(q <= 1000, "q is too large")
total = 0
for _ in range(q):
    parts = [int(v) for v in line().split()]
    need(len(parts) >= 2 and parts[0] in (1, 2), "a bad request")
    if parts[0] == 1:
        need(len(parts) == 2 and abs(parts[1]) <= 10 ** 9, "a bad add")
    else:
        k = parts[1]
        total += k
        need(0 <= k <= 1000 and len(parts) == k + 2 and all(1 <= p <= 10 ** 9 for p in parts[2:]), "a bad tray")
need(total <= 5000, "too many items")

need(AT == len(DATA), "extra lines at the end")
