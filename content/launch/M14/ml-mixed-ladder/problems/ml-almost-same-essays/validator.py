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
for _ in range(t):
    n, num, den, common = ints(4, 1, 12000)
    need(num <= den <= 100 and common <= 30, "num at most den, den at most 100, common at most 30")
    for _ in range(n):
        row = [int(x) for x in line().split()]
        need(len(row) >= 2 and row[0] == len(row) - 1, "the count and then that many words")
        need(all(0 <= x < 1000000 for x in row[1:]), "a word number is below 1000000")
        total += row[0]
need(total <= 90000, "at most 90000 words in all")

need(AT == len(DATA), "extra lines at the end")
