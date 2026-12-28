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


def text(least):
    row = line().split(" ")
    need(row[0].isdigit() and str(int(row[0])) == row[0] and least <= int(row[0]) <= 5000, "a count of words")
    need(len(row) == int(row[0]) + 1, "the count and the words do not fit")
    for w in row[1:]:
        need(1 <= len(w) <= 10 and all("a" <= ch <= "z" for ch in w), "a word has 1 to 10 small letters")
    return int(row[0])


for _ in range(t):
    row = line().split(" ")
    need(len(row) == 3 and row[0].isdigit() and row[1].isdigit(), "s, n and beta")
    need(1 <= int(row[0]) <= 2000 and 1 <= int(row[1]) <= 5, "s or n out of range")
    need(row[2].replace(".", "", 1).isdigit() and 0.1 <= float(row[2]) <= 10 and len(row[2].partition(".")[2]) <= 2, "beta from 0.1 to 10")
    for _ in range(int(row[0])):
        total += text(1)
        total += text(0)
need(total <= 60000, "at most 60000 words in all")

need(AT == len(DATA), "extra lines at the end")
