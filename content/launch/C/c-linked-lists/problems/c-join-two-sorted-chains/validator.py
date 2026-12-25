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


for _ in range(2):
    v = [int(t) for t in line().split()]
    need(len(v) >= 1 and 0 <= v[0] <= 25000 and len(v) == v[0] + 1, "bad count")
    need(all(-10**9 <= x <= 10**9 for x in v[1:]), "a round is out of range")
    need(v[1:] == sorted(v[1:]), "a chain is not sorted")

need(AT == len(DATA), "extra lines at the end")
