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


k, q = ints(2, 1)
need(k <= 10 and q <= 2000, "k or q is too large")
for _ in range(q):
    p = line().split()
    if p[0] in ("pumpkin", "melon"):
        need(len(p) == 3 and p[1].isalpha() and p[1].islower() and len(p[1]) <= 10 and 1 <= int(p[2]) <= 1000000000, "bad entry")
    elif p[0] == "merge":
        need(len(p) == 1, "bad merge")
    else:
        need(p[0] in ("show", "take") and p[1] in ("p", "o"), "bad operation")

need(AT == len(DATA), "extra lines at the end")
