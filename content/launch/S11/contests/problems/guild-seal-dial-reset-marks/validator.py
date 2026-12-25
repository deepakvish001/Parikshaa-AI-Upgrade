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


p, a, x, T, k = ints(5, 0, 10**18)
need(2 <= p <= 10**9, "p")
d = 2
while d * d <= p:
    need(p % d != 0, "p is prime")
    d += 1
need(1 <= a < p and 1 <= x < p and k <= 500, "limits")
seen = set()
for _ in range(k):
    s, t = ints(2, 1, p - 1)
    need(s not in seen, "marks differ")
    seen.add(s)

need(AT == len(DATA), "extra lines at the end")
