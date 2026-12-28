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
    m, g, n = ints(3, 1, 2000)
    need(m <= 100 and g <= 20, "m is at most 100 and g at most 20")
    total += n
    pairs, marks = set(), set()
    for _ in range(m):
        a, b, c = ints(3, 0, 99999)
        need(c >= 256, "made is at least 256")
        pairs.add((a, b))
    need(len(pairs) == m, "the pairs of a table are different")
    numbers = set()
    for _ in range(g):
        row = [int(x) for x in line().split()]
        need(len(row) >= 4 and 100000 <= row[0] <= 199999 and row[1] in (0, 1), "a number, 0 or 1, a length and code points")
        need(1 <= row[2] <= 12 and len(row) == 3 + row[2] and all(32 <= x <= 126 for x in row[3:]), "1 to 12 code points")
        marks.add(tuple(row[3:]))
        numbers.add(row[0])
    need(len(marks) == g and len(numbers) == g, "marks and their numbers are different")
    ints(n, 32, 126)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
