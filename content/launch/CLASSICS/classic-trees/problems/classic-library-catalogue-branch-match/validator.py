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


n, m = ints(2, 1, 20000)
for size in (n, m):
    seen = [0] * (size + 1)
    kids = [None] * (size + 1)
    for i in range(1, size + 1):
        v, l, r = ints(3, -10000, 20000)
        need(-10000 <= v <= 10000, "code out of range")
        kids[i] = (l, r)
        for c in (l, r):
            need(0 <= c <= size and c != 1, "bad child number")
            if c:
                seen[c] += 1
                need(seen[c] == 1, "a card with two parents")
    order = [1]
    for x in order:
        order += [c for c in kids[x] if c]
    need(len(order) == size, "not one tree")

need(AT == len(DATA), "extra lines at the end")
