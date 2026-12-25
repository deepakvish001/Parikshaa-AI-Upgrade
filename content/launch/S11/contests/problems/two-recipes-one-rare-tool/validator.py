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


n, m = ints(2, 1, 20000)
need(n <= 5000, "n is at most 5000")
total = 0
for _ in range(2 * n):
    row = line().split()
    need(len(row) >= 2, "a recipe line needs h and k")
    h, k, tools = int(row[0]), int(row[1]), [int(x) for x in row[2:]]
    need(1 <= h <= 10**9, "h out of range")
    need(k == len(tools), "k does not match the list")
    need(len(set(tools)) == k, "a tool is listed twice")
    need(all(1 <= t <= m for t in tools), "tool out of range")
    total += k
need(total <= 20000, "too many tools in all")

need(AT == len(DATA), "extra lines at the end")
