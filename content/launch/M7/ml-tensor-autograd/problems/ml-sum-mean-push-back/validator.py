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
    row = [int(v) for v in line().split()]
    need(2 <= len(row) <= 5 and row[0] == len(row) - 1 and all(s >= 1 for s in row[1:]), "a shape with 1 to 4 axes")
    shape, d = row[1:], row[0]
    size = 1
    for s in shape:
        size *= s
    total += size
    vals = line().split()
    need(len(vals) == size and all(-100 <= float(v) <= 100 for v in vals), "the numbers of the page")
    q = ints(1, 1, 5)[0]
    for _ in range(q):
        words = line().split()
        need(len(words) >= 3 and words[0] in ("sum", "mean") and words[1] in ("0", "1"), "how, keep and the axes")
        if words[2:] == ["all"]:
            gone = set(range(d))
        else:
            axes = [int(w) for w in words[2:]]
            need(all(-d <= a < d for a in axes), "an axis of the page")
            gone = {a % d for a in axes}
            need(len(gone) == len(axes), "different axes")
        left = 1
        for i, s in enumerate(shape):
            if i not in gone:
                left *= s
        vals = line().split()
        need(len(vals) == left and all(-100 <= float(v) <= 100 for v in vals), "the numbers of the seed")
need(total <= 60000, "at most 60000 numbers in all")

need(AT == len(DATA), "extra lines at the end")
