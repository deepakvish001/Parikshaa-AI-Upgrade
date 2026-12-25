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


n, q = ints(2, 1)
need(n <= 1000 and q <= 2000, "n or q is too large")
for _ in range(n):
    ints(2, 0, 10**6)
total = 0
for _ in range(q):
    t = line().split()
    need(len(t) >= 4 and t[0] in ("call", "apply") and t[1] in ("add", "take", "count"), "bad request")
    a, k = int(t[2]), int(t[3])
    need(1 <= a <= n and 0 <= k <= 50000 and len(t) == 4 + k, "bad account or k")
    need(all(0 <= int(x) <= 1000 for x in t[4:]), "amount out of range")
    total += k
need(total <= 200000, "too many amounts")

need(AT == len(DATA), "extra lines at the end")
