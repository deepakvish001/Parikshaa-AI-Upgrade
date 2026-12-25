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


w, q = ints(2, 0)
need(w <= 10**9 and 1 <= q <= 30000, "w or q is out of range")
for _ in range(q):
    part = [int(x) for x in line().split()]
    need(part and part[0] in (1, 2, 3), "unknown request")
    need(len(part) == (1 if part[0] == 2 else 2), "wrong number of values")
    need(all(abs(x) <= 10**9 for x in part), "value out of range")

need(AT == len(DATA), "extra lines at the end")
