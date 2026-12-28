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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    k, m, a, b = ints(4, 0, 256)
    need(2 <= k <= 8 and 1 <= m <= 2 ** k, "k or m out of range")
    need(1 <= a <= k and (b == 0 or a < b <= k), "a or b out of range")
    total += 2 ** k
    runs = line().split()
    need(len(runs) == m and len(set(runs)) == m, "m different runs")
    need(all(len(r) == k and set(r) <= {"0", "1"} for r in runs), "a run is k characters 0 or 1")
need(total <= 1024, "the sum of 2^k is at most 1024")

need(AT == len(DATA), "extra lines at the end")
