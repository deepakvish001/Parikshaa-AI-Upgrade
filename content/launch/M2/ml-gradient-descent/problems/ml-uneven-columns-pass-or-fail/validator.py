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


t = ints(1, 1, 10)[0]
old = new = 0
for _ in range(t):
    n, d, q = ints(3, 1, 4000)
    need(n >= 6 and d <= 8 and q <= 1000, "n, d or q is out of range")
    old += n
    new += q
    seen = set()
    for i in range(n + q):
        r = line().split()
        need(len(r) == (d + 1 if i < n else d) and all(-1e7 <= float(x) <= 1e7 for x in r), "a row of values")
        if i < n:
            need(r[-1] in ("0", "1"), "an answer is 0 or 1")
            seen.add(r[-1])
    need(len(seen) == 2, "both answers are there")
need(old <= 4000 and new <= 4000, "the sums of n and q are at most 4000")

need(AT == len(DATA), "extra lines at the end")
