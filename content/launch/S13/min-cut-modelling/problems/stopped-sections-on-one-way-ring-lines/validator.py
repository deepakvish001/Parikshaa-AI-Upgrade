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


n, m, q = ints(3, 1, 50000)
need(2 <= n <= 500 and m <= 1000, "n must be from 2 to 500 and m at most 1000")
total = 0
for _ in range(m):
    row = list(map(int, line().split()))
    need(len(row) >= 4 and len(row) == row[1] + 2, "a line has w, k and k stops, with k at least 2")
    need(1 <= row[0] <= 10**9, "w must be from 1 to 10^9")
    stops = row[2:]
    need(all(1 <= x <= n for x in stops), "a stop is from 1 to n")
    need(all(stops[i - 1] != stops[i] for i in range(len(stops))), "neighbouring stops must differ")
    total += len(stops)
need(total <= 2000, "the sum of all k is at most 2000")
ints(q, 0, 10**13)

need(AT == len(DATA), "extra lines at the end")
