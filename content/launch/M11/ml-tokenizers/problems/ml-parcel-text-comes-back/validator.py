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


def points(lo, hi):
    row = [int(x) for x in line().split()]
    need(len(row) >= 1 and row[0] == len(row) - 1 and lo <= row[0] <= hi, "a count and that many code points")
    need(all(1 <= c <= 1114111 and not 55296 <= c <= 57343 for c in row[1:]), "a code point is out of range")
    return tuple(row[1:])


for _ in range(t):
    v = ints(1, 0, 1000)[0]
    words = [points(1, 20) for _ in range(v)]
    need(len(set(words)) == v, "the words are different")
    need(all(len(w) == 1 or not set(w) & {9, 10, 32} for w in words), "a word is one chunk")
    total += len(points(0, 30000))
need(total <= 30000, "the sum of the letters is at most 30000")

need(AT == len(DATA), "extra lines at the end")
