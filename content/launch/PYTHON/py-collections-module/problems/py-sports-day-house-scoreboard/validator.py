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


n = None
first = ints(2, 0, 10000)
need(first[1] <= 5000, "too many questions")
def word(w):
    return 1 <= len(w) <= 8 and w.isalpha() and w.islower()
houses, events = set(), set()
for _ in range(first[0]):
    a = line().split()
    need(len(a) == 3 and word(a[0]) and word(a[1]), "bad entry")
    need(-100 <= int(a[2]) <= 100, "points out of range")
    houses.add(a[0])
    events.add(a[1])
need(len(houses) <= 50 and len(events) <= 40, "too many names")
for _ in range(first[1]):
    a = line().split()
    need(len(a) == 2 and word(a[0]) and word(a[1]), "bad question")

need(AT == len(DATA), "extra lines at the end")
