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
cells = pairs = shown = 0
for _ in range(t):
    n, v, q, k = ints(4, 1, 2000)
    cells += (n + q) * v
    pairs += q * n
    shown += q * min(k, n)
    for _ in range(n + q):
        ints(v, 0, 50)
need(cells <= 200000, "the sum of (N + Q) times V is at most 200000")
need(pairs <= 500000, "the sum of Q times N is at most 500000")
need(shown <= 20000, "the sum of Q times min(k, N) is at most 20000")

need(AT == len(DATA), "extra lines at the end")
