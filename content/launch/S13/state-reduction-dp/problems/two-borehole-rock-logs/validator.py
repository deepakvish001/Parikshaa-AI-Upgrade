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


n, m, change, first, step, limit = ints(6, 0)
need(1 <= n <= 4 * 10**5 and 1 <= m <= 4 * 10**5, "a length is out of range")
need(1 <= change <= 500 and first <= 500 and 1 <= step <= 500 and limit <= 500, "a cost is out of range")
for size in (n, m):
    text = line()
    need(len(text) == size, "a log has another length")
    need(text.isalpha() and text.isascii() and text.islower(), "only the letters a to z")

need(AT == len(DATA), "extra lines at the end")
