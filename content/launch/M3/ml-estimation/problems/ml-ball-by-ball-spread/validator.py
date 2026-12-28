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
books = work = total = 0
for _ in range(t):
    k, q = ints(2, 1, 20000)
    need(k <= 100, "at most 100 notebooks")
    books += k
    work += q
    need(books <= 1000 and work <= 20000, "too many notebooks or lines")
    seen = [0] * (k + 1)
    asks = 0
    for _ in range(q):
        row = line().split()
        need(len(row) >= 2 and row[0] in ("add", "join", "ask") and 1 <= int(row[1]) <= k, "a known piece of work")
        i = int(row[1])
        if row[0] == "add":
            m = int(row[2])
            need(m >= 1 and len(row) == 3 + m and all(0 <= float(x) <= 100000000 for x in row[3:]), "m readings from 0 to 100000000")
            total += m
            seen[i] += m
        elif row[0] == "join":
            need(len(row) == 3 and 1 <= int(row[2]) <= k and int(row[2]) != i, "two different notebooks")
            seen[i] += seen[int(row[2])]
        else:
            need(len(row) == 2, "ask names one notebook")
            asks += 1
        need(seen[i] <= 10 ** 15, "a count is too large")
    need(asks >= 1, "at least one ask")
need(total <= 50000, "the sum of m is at most 50000")

need(AT == len(DATA), "extra lines at the end")
