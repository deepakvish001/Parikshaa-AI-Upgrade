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


q = ints(1, 1, 10**4)[0]
names = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) == 3, "each line has k, s and d")
    k, s, d = int(parts[0]), parts[1], int(parts[2])
    need(2 <= k <= 26, "k lies in 2..26")
    need(1 <= len(s) <= 50 and all(c in names[:k] for c in s), "bad letter")
    place = 0
    for c in s:
        place = place * k + names.index(c) + 1
    need(place <= 10**15, "label too far")
    need(-10**15 <= d <= 10**15, "d out of range")

need(AT == len(DATA), "extra lines at the end")
