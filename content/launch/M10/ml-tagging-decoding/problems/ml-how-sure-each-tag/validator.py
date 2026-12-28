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
words, size = 0, 0
for _ in range(t):
    T, K = ints(2, 1, 5000)
    need(K <= 12, "at most 12 tags")
    words += T
    size += T * K
    for _ in range(2 + K + T):
        row = line().split()
        need(len(row) == K and all(-500 <= float(x) <= 500 for x in row), "K scores from -500 to 500")
need(words <= 5000, "the sum of T is at most 5000")
need(size <= 40000, "the sum of T * K is at most 40000")

need(AT == len(DATA), "extra lines at the end")
