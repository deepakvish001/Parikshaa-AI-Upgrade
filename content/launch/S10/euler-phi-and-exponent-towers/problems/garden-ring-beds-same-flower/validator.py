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


p, k, n = ints(3, 1, 10**9)
need(p >= 3 and all(p % d for d in range(2, int(p ** 0.5) + 1)), "p must be an odd prime")
need(k <= 30 and p ** k <= 10**9, "p^k is at most 10^9")
need(n <= 30000, "n is at most 30000")
for a in ints(n, 1, p ** k - 1):
    need(a % p != 0, "p must not divide a rule")

need(AT == len(DATA), "extra lines at the end")
