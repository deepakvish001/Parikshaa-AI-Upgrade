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


def numbers(count):
    row = line().split()
    need(len(row) == count and all(-10 <= float(x) <= 10 for x in row), "%d numbers from -10 to 10" % count)


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    shapes = []
    for _ in range(3):
        head = [int(x) for x in line().split()]
        need(len(head) >= 1 and 0 <= head[0] <= 4 and len(head) == head[0] + 1, "k from 0 to 4 and k sizes")
        need(all(1 <= s <= 30000 for s in head[1:]), "a size from 1 to 30000")
        size = 1
        for s in head[1:]:
            size *= s
        need(size <= 30000, "an array of at most 30000 entries")
        shapes.append(head[1:])
        numbers(size)
    size = 1
    for i in range(1, 5):
        sizes = {s[-i] for s in shapes if len(s) >= i} - {1}
        need(len(sizes) <= 1, "the shapes fit together")
        size *= max(sizes, default=1)
    total += size
    numbers(size)
need(total <= 30000, "the entries of y are at most 30000 in all")

need(AT == len(DATA), "extra lines at the end")
