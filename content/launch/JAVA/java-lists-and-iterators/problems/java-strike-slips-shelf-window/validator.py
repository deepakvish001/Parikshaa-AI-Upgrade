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


n, q = ints(2, 0)
need(1 <= n <= 100000 and q <= 20, "n or q out of range")
row = ints(n, 0, 10**9)
for _ in range(q):
    l, r = ints(2, 1)
    need(l <= r <= len(row), "bad window")
    part = row[l - 1:r]
    stay = []
    j = 0
    while j < len(part):
        if part[j]:
            stay.append(part[j])
            j += 1
            continue
        if stay:
            stay.pop()
        j += 1
        if j < len(part) and part[j]:
            j += 1
    row[l - 1:r] = stay

need(AT == len(DATA), "extra lines at the end")
