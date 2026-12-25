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


n, k, p = ints(3, 1)
need(n <= 10**9, "n must be at most 10^9")
need(k <= 26, "k must be at most 26")
need(p <= 30, "p must be at most 30")
seen = set()
total = 0
for _ in range(p):
    w = line()
    need(len(w) >= 1, "a charm has at least one letter")
    need(all("a" <= x <= chr(96 + k) for x in w), "a charm uses the first k letters")
    need(w not in seen, "the charms must be different")
    seen.add(w)
    total += len(w)
need(total <= 30, "the total length must be at most 30")

need(AT == len(DATA), "extra lines at the end")
