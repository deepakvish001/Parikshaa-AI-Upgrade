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


n, k, w = line().split()
n, k, w = int(n), int(k), int(w)
need(1 <= n <= 70000 and 1 <= k <= 100000 and 0 <= w <= 10**6, "bad first line")
prev = 0
for i in range(n):
    t, p, s, a = ints(4, 0, 10**6)
    need(t >= prev, "times must not decrease")
    need(1 <= p <= 10**5 and 1 <= s <= 10**5 and 1 <= a <= 10**5, "value out of range")
    prev = t

need(AT == len(DATA), "extra lines at the end")
