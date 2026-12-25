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


n, m = ints(2, 1, 80000)
need(n <= 18, "n must be at most 18")
ints(n, 1, 10**6)
g = ints(n, 0, 2**17 - 1)
for i, v in enumerate(g):
    need(v < 1 << i, "a mentor has a smaller number")
for _ in range(m):
    kind, mask = ints(2, 1, (1 << n) - 1)
    need(kind <= 2, "need is 1 or 2")
    need(bin(mask).count("1") >= kind, "too few reviewers")

need(AT == len(DATA), "extra lines at the end")
