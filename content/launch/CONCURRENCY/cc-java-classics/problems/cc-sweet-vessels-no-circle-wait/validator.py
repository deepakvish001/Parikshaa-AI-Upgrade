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


m, k, r = ints(3, 1)
need(3 <= m <= 8 and k <= 6 and r <= 3, "m, k or r is out of range")
import sys
for _ in range(k):
    parts = [int(x) for x in line().split()]
    c = parts[0]
    need(2 <= c <= 3 and len(parts) == c + 3, "a slip has the wrong length")
    v = parts[1:1 + c]
    need(len(set(v)) == c and all(0 <= x < m for x in v), "bad vessels")
    need(1 <= parts[c + 1] <= 100 and parts[c + 2] in (0, 1), "bad minutes or flag")

need(AT == len(DATA), "extra lines at the end")
