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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "n and five chances")
    n = int(row[0])
    need(1 <= n <= 20000, "n from 1 to 20000")
    need(all(0.0001 <= float(x) <= 0.9999 for x in row[1:4]), "prior, hit, wrong from 0.0001 to 0.9999")
    need(0 <= float(row[4]) <= 0.9999 and 0 <= float(row[5]) <= 1, "bad up to 0.9999, stuck up to 1")
    total += n
    cards = ints(n, 0, 1000000)
    pos = ints(n, 0, 1000000)
    need(all(p <= k for p, k in zip(pos, cards)), "positives at most cards")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
