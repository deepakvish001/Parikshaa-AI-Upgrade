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


n, q, x, w = ints(4, 0)
need(1 <= n <= 774 and x <= n and w <= 12, "n, x or w is out of range")
# the largest n that 0, 1, 2, ... questions can always solve
full = [1, 1, 2, 3, 6, 11, 20, 36, 66, 121, 223, 415, 774]
need(q == min(i for i in range(13) if full[i] >= n), "q must be the smallest limit that is enough")

need(AT == len(DATA), "extra lines at the end")
