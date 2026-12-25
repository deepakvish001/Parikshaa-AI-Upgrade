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


n, m = ints(2, 1)
need(2 <= n <= 40000 and 1 <= m <= 20000, "n or m out of range")
up = ints(n - 1, 1)
for i, u in enumerate(up):
    need(u < i + 2, f"parent of pole {i + 2} must be smaller")
ints(n - 1, 1, 10**6)
used = 0
for _ in range(m):
    row = ints(None, 1)
    k = row[0]
    need(k >= 2 and len(row) == k + 1, "a list has the wrong size")
    need(len(set(row[1:])) == k and max(row[1:]) <= n, "poles of a list must differ and exist")
    used += k
need(used <= 40000, "the sum of k is too large")

need(AT == len(DATA), "extra lines at the end")
