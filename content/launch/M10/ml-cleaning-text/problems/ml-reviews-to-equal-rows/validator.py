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
total = area = 0
for _ in range(t):
    a, b, least, most, width = ints(5, 1, 50000)
    need(a <= 20000 and b <= 20000 and width <= 200, "a, b or width is too large")
    area += b * width
    for _ in range(a + b):
        row = line().split(" ")
        need(row[0].isdigit() and str(int(row[0])) == row[0] and int(row[0]) == len(row) - 1 and len(row) <= 1001, "k and then k words")
        need(all(1 <= len(w) <= 12 and all("a" <= c <= "z" for c in w) for w in row[1:]), "a word has 1 to 12 letters a-z")
        total += len(row) - 1
need(total <= 100000, "too many words")
need(area <= 60000, "the tables are too large")

need(AT == len(DATA), "extra lines at the end")
