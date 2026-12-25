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


n, q, p = ints(3, 1, 10**9)
need(n <= 28000 and q <= 28000 and p >= 2, "n, q or p out of range")
need(all(p % d for d in range(2, int(p**0.5) + 1)), "p must be prime")
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(len(row) == (5 if row[0] == 1 else 2) and row[0] in (1, 2), "a line is 1 a b r s or 2 a")
    need(1 <= row[1] <= n, "coin out of range")
    if row[0] == 1:
        need(1 <= row[2] <= n, "coin out of range")
        need(1 <= row[3] < p and 0 <= row[4] < p, "r or s out of range")

need(AT == len(DATA), "extra lines at the end")
