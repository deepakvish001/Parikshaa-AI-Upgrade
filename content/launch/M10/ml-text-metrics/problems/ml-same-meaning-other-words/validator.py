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
cells_, total = 0, 0


def number(s, lo, hi):
    body = s[1:] if s.startswith("-") else s
    need(body.replace(".", "", 1).isdigit() and len(body.partition(".")[2]) <= 2 and lo <= float(s) <= hi, "a number out of range")


for _ in range(t):
    V, d, M = ints(3, 1, 2000)
    need(V <= 1000 and d <= 64, "V or d out of range")
    cells_ += V * d
    for _ in range(V):
        row = line().split(" ")
        need(len(row) == d, "d numbers in a vector")
        for s in row:
            number(s, -100, 100)
    for i in range(2 * M):
        row = line().split(" ")
        need(all(s.isdigit() for s in row), "whole numbers")
        need(int(row[0]) == len(row) - 1 and (i % 2) + int(row[0]) >= 1 and int(row[0]) <= 2000, "the count and the words do not fit")
        need(all(int(s) < V for s in row[1:]), "a word number is below V")
        total += len(row) - 1
    row = line().split(" ")
    need(len(row) == M, "M marks")
    for s in row:
        number(s, 0, 10)
need(cells_ <= 40000 and total <= 100000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")
