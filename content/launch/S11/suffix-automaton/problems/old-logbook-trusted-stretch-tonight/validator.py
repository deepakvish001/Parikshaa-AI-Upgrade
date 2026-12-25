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


a = line()
need(a.isalpha() and a.islower() and 1 <= len(a) <= 10**5, "bad s")
b = line()
need(b.isalpha() and b.islower() and 1 <= len(b) <= 10**5, "bad t")
k = ints(2, 1, 10**5)
need(k[1] <= 4 * 10**4, "too many questions")
for _ in range(k[1]):
    l, r = ints(2, 1, len(b))
    need(l <= r, "l is after r")

need(AT == len(DATA), "extra lines at the end")
