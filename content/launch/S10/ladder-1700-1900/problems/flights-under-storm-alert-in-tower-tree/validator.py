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


n, q = ints(2, 1, 30000)
if n > 1:
    up = ints(n - 1, 1)
    for i, u in enumerate(up):
        need(u < i + 2, "boss must be smaller")
ints(n, 0, 10**9)
for _ in range(q):
    parts = line().split()
    need(len(parts) in (2, 3) and parts[0] in ("1", "2"), "bad event")
    need(len(parts) == (2 if parts[0] == "1" else 3), "wrong length")
    need(1 <= int(parts[1]) <= n, "bad tower")
    need(len(parts) == 2 or 0 <= int(parts[2]) <= 10**9, "bad flights")

need(AT == len(DATA), "extra lines at the end")
