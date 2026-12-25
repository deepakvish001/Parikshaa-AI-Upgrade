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


n, L, q = line().split()
n, L, q = int(n), int(L), int(q)
need(1 <= n <= 40000 and 2 <= L <= 10**9 and 1 <= q <= 40000, "n, L or q out of range")
pos = ints(n, 1, L - 1)
need(len(set(pos)) == n, "positions must differ")
d = line().strip()
need(len(d) == n and set(d) <= {"E", "W"}, "dir must be n letters E or W")
ints(q, 1, n)

need(AT == len(DATA), "extra lines at the end")
