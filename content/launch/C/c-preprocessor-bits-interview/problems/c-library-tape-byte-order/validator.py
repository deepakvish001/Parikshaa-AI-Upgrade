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
need(4 <= n <= 120000 and q <= 40000, "n or q is out of range")
s = line().strip()
need(len(s) == 2 * n and all(c in "0123456789abcdefABCDEF" for c in s), "bad tape")
for _ in range(q):
    t = line().split()
    need(len(t) == 3 and t[0] in ("B", "L"), "bad question")
    p, k = int(t[1]), int(t[2])
    need(p >= 0 and k >= 1 and p + 4 * k <= n, "records outside the tape")

need(AT == len(DATA), "extra lines at the end")
