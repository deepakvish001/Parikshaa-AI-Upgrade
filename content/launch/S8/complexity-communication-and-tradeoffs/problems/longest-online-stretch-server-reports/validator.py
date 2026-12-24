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


m = ints(1, 1, 2 * 10**4)[0]
for _ in range(m):
    size, start, end, best = ints(4, 0, 10**9)
    need(size >= 1 and start <= best <= size and end <= best, "order of the four numbers")
    if start == size or end == size or best == size:
        need(start == end == best == size, "a fully online block has all four equal")
    else:
        need(start + end + 1 <= size, "start and end need an offline minute between")
        need(best == max(start, end) or start + best + end + 2 <= size, "no room for the inner run")

need(AT == len(DATA), "extra lines at the end")
