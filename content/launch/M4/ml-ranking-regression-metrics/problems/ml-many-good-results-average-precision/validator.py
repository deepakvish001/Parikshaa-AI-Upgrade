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
all_q = all_n = 0
for _ in range(t):
    q, k = ints(2, 1, 200000)
    need(q <= 50000, "q is at most 50000")
    lengths = ints(q, 0, 200000)
    totals = ints(q, 0, 200000)
    size = sum(lengths)
    need(1 <= size <= 200000, "a case shows between 1 and 200000 books")
    rel = ints(size, 0, 1)
    at = 0
    for n, total in zip(lengths, totals):
        need(sum(rel[at:at + n]) <= total, "a total is never less than the good books shown")
        at += n
    all_q += q
    all_n += size
need(all_q <= 50000 and all_n <= 200000, "the sums of q and of the lengths are bounded")

need(AT == len(DATA), "extra lines at the end")
