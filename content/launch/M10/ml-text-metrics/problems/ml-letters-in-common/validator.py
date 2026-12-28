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


def text(row):
    need(1 <= len(row) <= 20000, "a line has 1 to 20000 characters")
    need(all(w and all("a" <= ch <= "z" for ch in w) for w in row.split(" ")), "small letters, one space between words")
    return len(row)


for _ in range(t):
    row = line().split(" ")
    need(len(row) == 3 and row[0].isdigit() and row[1].isdigit(), "k, top and beta")
    need(1 <= int(row[0]) <= 2000 and 1 <= int(row[1]) <= 8, "k or top out of range")
    need(row[2].replace(".", "", 1).isdigit() and 0.1 <= float(row[2]) <= 10 and len(row[2].partition(".")[2]) <= 2, "beta from 0.1 to 10")
    total += text(line())
    for _ in range(int(row[0])):
        x = line()
        total += 1 if x == "-" else text(x)
need(total <= 100000, "at most 100000 characters in all")

need(AT == len(DATA), "extra lines at the end")
