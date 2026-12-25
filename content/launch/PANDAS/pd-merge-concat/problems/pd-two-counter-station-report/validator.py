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
def word(w):
    need(w.isalpha() and w.islower() and len(w) <= 10, "word")
total = [0, 0, 0]
for _ in range(t):
    x = line().split()
    need(len(x) == 3 and all(w.isdigit() for w in x), "sizes")
    s, a, b = map(int, x)
    need(1 <= s <= 1000 and 1 <= a <= 2000 and 1 <= b <= 2000, "sizes range")
    total = [total[0] + s, total[1] + a, total[2] + b]
    for _ in range(s):
        y = line().split()
        need(len(y) == 2, "register")
        word(y[0]); word(y[1])
    for size in (a, b):
        ids = set()
        for _ in range(size):
            y = line().split()
            need(len(y) == 4 and y[0].isdigit() and y[3].isdigit(), "booking")
            need(1 <= int(y[0]) <= 1000000 and y[0] not in ids, "id")
            need(1 <= int(y[3]) <= 1000, "weight")
            word(y[1]); word(y[2])
            ids.add(y[0])
need(max(total) <= 8000, "sum too large")

need(AT == len(DATA), "extra lines at the end")
