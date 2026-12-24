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


n, count = ints(2, 0, 60000)
need(1 <= n and count <= 30000, "n or L out of range")
total = 0
for _ in range(count):
    row = ints()
    need(row[0] == len(row) - 1 and row[0] >= 2, "a wrong line length")
    need(min(row[1:]) >= 1 and max(row[1:]) <= n, "an island out of range")
    need(len(set(row[1:])) == row[0], "an island twice in one line")
    total += row[0]
need(total <= 60000, "too many stops")

need(AT == len(DATA), "extra lines at the end")
