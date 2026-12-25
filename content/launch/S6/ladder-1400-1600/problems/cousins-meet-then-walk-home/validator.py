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


r, c, k = ints(3, 1, 1000)
need(r <= 300 and c <= 300, "r and c up to 300")
count = {"A": 0, "B": 0, "G": 0}
for i in range(r):
    row = line()
    need(len(row) == c and set(row) <= {".", "#", "A", "B", "G"}, "a row must have c allowed characters")
    for k in count:
        count[k] += row.count(k)
need(count == {"A": 1, "B": 1, "G": 1}, "exactly one A, B and G")

need(AT == len(DATA), "extra lines at the end")
