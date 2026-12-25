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


n, m = map(int, line().split())
need(1 <= n <= 20000 and 1 <= m <= 10000, "n or m out of range")
for _ in range(n):
    part = [int(x) for x in line().split()]
    need(len(part) >= 2 and 1 <= part[0] <= 10**9 and 0 <= part[1] <= 3, "bad ballot")
    need(len(part) == 2 + part[1] and len(set(part[2:])) == part[1], "dishes must match the count and differ")
    need(all(1 <= d <= m for d in part[2:]), "dish out of range")

need(AT == len(DATA), "extra lines at the end")
