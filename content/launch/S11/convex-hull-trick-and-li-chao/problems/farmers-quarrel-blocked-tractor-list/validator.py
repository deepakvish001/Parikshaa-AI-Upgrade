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


n, q = ints(2, 1, 3 * 10**4)
need(q <= 2 * 10**4, "q too big")
for _ in range(n):
    fee, rate = ints(2, 0, 10**9)
    need(rate <= 10**6, "rate too big")
total = 0
for _ in range(q):
    parts = [int(v) for v in line().split()]
    need(len(parts) >= 2, "h and c missing")
    h, c, ban = parts[0], parts[1], parts[2:]
    need(1 <= h <= 10**6, "h out of range")
    need(c == len(ban), "wrong list length")
    need(len(set(ban)) == c and all(1 <= v <= n for v in ban), "bad list")
    total += c
need(total <= 4 * 10**4, "lists too long")

need(AT == len(DATA), "extra lines at the end")
