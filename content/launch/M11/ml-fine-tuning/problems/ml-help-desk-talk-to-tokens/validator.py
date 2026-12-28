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
total = 0


def words_of(row, most, least):
    need(len(row) >= 1 and row[0].isdigit(), "a count comes first")
    k = int(row[0])
    need(least <= k <= most and len(row) == k + 1, "the count fits the ids")
    need(all(x.isdigit() and 10 <= int(x) <= 50000 for x in row[1:]), "ids from 10 to 50000")
    return k


for _ in range(t):
    m, _open = ints(2, 0, 5000)
    need(_open <= 1, "open_answer is 0 or 1")
    total += words_of(line().split(), 50, 1)
    for i in range(m):
        row = line().split()
        need(len(row) >= 2 and row[0] in ("system", "customer", "agent"), "a role comes first")
        need(row[0] != "system" or i == 0, "system only as the first turn")
        total += words_of(row[1:], 1000, 0)
need(total <= 100000, "at most 100000 ids")

need(AT == len(DATA), "extra lines at the end")
