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


n, q = ints(2, 1, 50000)
need(n >= 2, "n is below 2")
for i, p in enumerate(ints(n - 1, 1)):
    need(p < i + 2, f"p of cavern {i + 2} must be smaller than {i + 2}")
total = 0
for _ in range(q):
    row = ints(None, 1, n)
    need(row[0] == len(row) - 1, "k is not the number of caverns that follow")
    need(len(set(row[1:])) == row[0], "a cavern is named twice")
    total += row[0]
need(total <= 60000, "the sum of k is above 60000")

need(AT == len(DATA), "extra lines at the end")
