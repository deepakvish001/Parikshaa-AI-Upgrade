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


n, q = ints(2, 0, 1000)
need(q >= 1, "no question")
for _ in range(n):
    row = line().split(" ")
    need(len(row) == 2 and 1 <= len(row[0]) <= 10 and row[0].isalpha() and row[0].islower(), "bad record")
    need(row[1].isdigit() and int(row[1]) <= 1000, "bad quantity")
for _ in range(q):
    name = line()
    need(1 <= len(name) <= 10 and name.isalpha() and name.islower(), "bad name")

need(AT == len(DATA), "extra lines at the end")
