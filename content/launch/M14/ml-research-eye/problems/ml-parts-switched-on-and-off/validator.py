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
    k = ints(1, 1, 14)[0]
    total += 2 ** k
    need(total <= 16384, "the sum of 2^k is at most 16384")
    seen = set()
    for _ in range(2 ** k):
        row = line().split()
        need(len(row) == 2 and len(row[0]) == k and set(row[0]) <= {"0", "1"}, "a word of k digits and a score")
        need(row[1].isdigit() and int(row[1]) <= 100000, "a score is from 0 to 100000")
        seen.add(row[0])
    need(len(seen) == 2 ** k, "every setting comes once")

need(AT == len(DATA), "extra lines at the end")
