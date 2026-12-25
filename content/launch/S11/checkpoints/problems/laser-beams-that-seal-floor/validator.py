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


n = ints(1, 1, 25000)[0]
rows, cols = {}, {}
for _ in range(n):
    a, b, c, d = ints(4, 0, 10**6)
    need(a <= c and b <= d and (a == c) != (b == d), "a beam is horizontal or vertical with its ends in order")
    if b == d:
        rows.setdefault(b, []).append((a, c))
    else:
        cols.setdefault(a, []).append((b, d))
for book in (rows, cols):
    for parts in book.values():
        parts.sort()
        for p, q in zip(parts, parts[1:]):
            need(p[1] < q[0], "two beams of one direction must not touch")

need(AT == len(DATA), "extra lines at the end")
