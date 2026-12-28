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
rows = cooks = tokens = 0
for _ in range(t):
    n, s = ints(2, 1, 20000)
    rows += n
    cooks += s
    need(rows <= 20000 and cooks <= 2000, "the sum of n is at most 20000 and of s at most 2000")
    ints(s, 1, 1000)
    for _ in range(n):
        row = [int(x) for x in line().split()]
        need(len(row) >= 2 and row[0] == len(row) - 1, "a length and as many tokens")
        need(all(0 <= x <= 30000 for x in row[1:]), "a token from 0 to 30000")
        tokens += row[0]
need(tokens <= 120000, "the sum of all lengths is at most 120000")

need(AT == len(DATA), "extra lines at the end")
