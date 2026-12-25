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


n, m = ints(2, 1, 5 * 10**4)
need(2 <= n <= 3 * 10**4, "n is between 2 and 3 * 10^4")
total = 0
for v in range(2, n + 1):
    row = ints(None)
    need(len(row) >= 3, "p, z and t come first")
    p, z, t = row[:3]
    need(1 <= p < v, "the parent has a smaller number")
    need(0 <= z <= 10**4, "a toll is between 0 and 10^4")
    need(t == len(row) - 3 and t >= 0, "t numbers follow")
    c = row[3:]
    need(all(0 <= x <= 10**4 for x in c), "a share is between 0 and 10^4")
    need(all(a >= b for a, b in zip(c, c[1:])), "the shares never go up")
    total += t
need(total <= 6 * 10**4, "too many shares in all")

need(AT == len(DATA), "extra lines at the end")
