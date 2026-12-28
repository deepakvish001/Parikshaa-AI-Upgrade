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
for _ in range(3 * t):
    row = line().split(" ")
    need(row[0].isdigit() and int(row[0]) == len(row) - 1 <= 20000, "the count and the words do not agree")
    need(all(1 <= len(w) <= 12 and w.isascii() and w.isalpha() for w in row[1:]), "a word has 1 to 12 plain letters")
    total += len(row) - 1
need(total <= 60000, "all lists together hold at most 60000 words")

need(AT == len(DATA), "extra lines at the end")
