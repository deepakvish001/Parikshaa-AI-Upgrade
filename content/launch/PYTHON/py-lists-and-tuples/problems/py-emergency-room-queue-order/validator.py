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


n, = ints(1, 1)
need(n <= 20000, "n is too large")
seen = set()
for _ in range(n):
    w = line().split()
    need(len(w) == 4 and 1 <= len(w[0]) <= 8 and w[0].isalpha() and w[0].islower() and w[0] not in seen, "bad patient")
    seen.add(w[0])
    s, a, t = int(w[1]), int(w[2]), int(w[3])
    need(1 <= s <= 5 and 0 <= a <= 110 and 0 <= t <= 1440, "value out of range")

need(AT == len(DATA), "extra lines at the end")
