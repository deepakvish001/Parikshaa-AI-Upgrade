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


n, q = ints(2, 1, 10**5)
ints(n, 1, 3)
import sys as _s
for _ in range(q):
    a = line().split()
    need(len(a) in (2, 3), "bad event")
    kind, v = int(a[0]), int(a[1])
    need(1 <= v <= 10**5, "vehicle out of range")
    need((kind == 1 and len(a) == 3 and 1 <= int(a[2]) <= 3) or (kind == 2 and len(a) == 2), "bad event")

need(AT == len(DATA), "extra lines at the end")
