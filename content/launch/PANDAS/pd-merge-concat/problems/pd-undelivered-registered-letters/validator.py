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


t, = ints(1, 1, 100)
sb = sr = 0
def word(w):
    need(w.isalpha() and w.islower() and len(w) <= 10, "word")
def num(w):
    need(w.isdigit() and 1 <= int(w) <= 1000000, "number")
for _ in range(t):
    a = line().split()
    need(len(a) == 2 and a[0].isdigit() and a[1].isdigit(), "sizes")
    b, r = int(a[0]), int(a[1])
    need(1 <= b <= 2000 and 0 <= r <= 2000, "sizes range")
    sb += b
    sr += r
    seen = set()
    for _ in range(b):
        x = line().split()
        need(len(x) == 3, "letter")
        word(x[0]); num(x[1]); word(x[2])
        need((x[0], x[1]) not in seen, "booked twice")
        seen.add((x[0], x[1]))
    for _ in range(r):
        x = line().split()
        need(len(x) == 2, "receipt")
        word(x[0]); num(x[1])
need(sb <= 10000 and sr <= 10000, "sum too large")

need(AT == len(DATA), "extra lines at the end")
