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


n, m = ints(2, 0, 400)
need(n >= 1, "n is at least 1")
ints(n, 0, 10**9)
ints(n, 0, 10**9)
total = 0
for _ in range(m):
    row = [int(x) for x in line().split()]
    need(len(row) >= 5, "a company has p, q, r, k and k stations")
    need(all(0 <= x <= 10**9 for x in row[:3]), "p, q and r are from 0 to 10^9")
    k, stops = row[3], row[4:]
    need(len(stops) == k and len(set(stops)) == k, "k different stations")
    need(all(1 <= x <= n for x in stops), "a station is from 1 to n")
    total += k
need(total <= 4000, "the sum of all k is at most 4000")

need(AT == len(DATA), "extra lines at the end")
