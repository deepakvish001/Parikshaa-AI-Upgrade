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
turns = letters = 0
for _ in range(t):
    k, limit = ints(2, 1, 100000)
    turns += k
    need(turns <= 20000, "the sum of k is at most 20000")
    for i in range(k):
        row = line().split()
        need(len(row) >= 2 and row[0] in ("S", "U", "A"), "a turn starts with S, U or A and a count")
        need(row[0] != "S" or i == 0, "only the first turn can be the system turn")
        need(row[1].isdigit() and len(row) == 2 + int(row[1]), "m code points")
        need(all(x.isdigit() and 1 <= int(x) <= 1114111 and not 55296 <= int(x) <= 57343 for x in row[2:]), "a code point is out of range")
        letters += int(row[1])
need(letters <= 100000, "the sum of m is at most 100000")

need(AT == len(DATA), "extra lines at the end")
