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


t = ints(1, 1, 60)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 4, "n, m and the peg")
    n, m = int(row[0]), int(row[1])
    need(1 <= n <= 150 and 1 <= m <= 400, "n from 1 to 150, m from 1 to 400")
    need(all(abs(float(v)) <= 100000 for v in row[2:]), "the peg is within 100000")
    for i in range(n + m):
        row = line().split()
        need(len(row) == (3 if i < n else 2), "x and y, and a colour for a known dot")
        need(all(abs(float(v)) <= 100000 for v in row[:2]), "a place is within 100000")
        need(i >= n or row[2] in ("0", "1", "2", "3"), "a colour is 0, 1, 2 or 3")

need(AT == len(DATA), "extra lines at the end")
