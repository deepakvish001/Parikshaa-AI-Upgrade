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


q, = ints(1, 1, 60000)
shown = 0
for _ in range(q):
    p = line().split()
    need(len(p) >= 3 and p[0] in ("0", "1") and p[1] in ("put", "take", "between", "lighter"), "bad line")
    need(len(p) == (4 if p[1] == "between" else 3), "bad count of values")
    v = [int(x) for x in p[2:]]
    need(all(1 <= x <= 10**6 for x in v) and v == sorted(v), "bad weight")
    shown += p[1] != "put"
need(shown > 0, "prints nothing")

need(AT == len(DATA), "extra lines at the end")
