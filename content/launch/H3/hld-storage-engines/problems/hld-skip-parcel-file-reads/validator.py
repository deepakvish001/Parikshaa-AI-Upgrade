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


q = ints(1, 3, 3000)[0]
places, k = ints(2, 1, 10**5)
need(k <= 8 and q >= 1 + k, "k is out of range")
for _ in range(k):
    a, b = ints(2, 0, 10**6)
    need(a >= 1, "a must be 1 or more")
there = set()
for _ in range(q - 1 - k):
    w = line().split(" ")
    if w[0] in ("clean", "marked"):
        need(len(w) == 1, "a word too many")
        continue
    need(len(w) == 2 and w[0] in ("add", "gone", "find") and w[1].isdigit(), "a command and a parcel")
    p = int(w[1])
    need(1 <= p <= 10**6, "parcel out of range")
    if w[0] == "add":
        there.add(p)
    elif w[0] == "gone":
        need(p in there, "gone, but not in the file")
        there.remove(p)

need(AT == len(DATA), "extra lines at the end")
