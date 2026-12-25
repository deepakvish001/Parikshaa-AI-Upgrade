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


n, q = ints(2, 0)
need(1 <= n <= 20000 and q <= 20000, "n or q out of range")
seen = set()
for _ in range(n):
    w = line().split()
    need(len(w) == 4 and 1 <= len(w[1]) <= 8 and w[1].isalpha() and w[1].islower(), "bad scene")
    num, cast, mins = int(w[0]), int(w[2]), int(w[3])
    need(1 <= num <= 100000 and num not in seen and 1 <= cast <= 50 and 1 <= mins <= 500, "value out of range")
    seen.add(num)
for _ in range(q):
    w = line().split()
    need(len(w) == 2 and w[0] in ("place", "cast", "minutes") and w[1] in ("up", "down"), "bad click")

need(AT == len(DATA), "extra lines at the end")
