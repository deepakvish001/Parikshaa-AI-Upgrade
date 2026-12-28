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


def size(shape):
    n = 1
    for s in shape:
        n *= s
    return n


t = ints(1, 1, 60)[0]
leaves = lasts = 0
for _ in range(t):
    m = ints(1, 1, 12)[0]
    made = []
    for r in range(m):
        word, *rest = line().split()
        rest = [int(v) for v in rest]
        if word == "leaf":
            new = rest
            leaves += size(new)
        elif word in ("reshape", "turn"):
            need(len(rest) >= 2 and 0 <= rest[0] < r, "a sheet made before")
            old, new = made[rest[0]], rest[1:]
            if word == "turn":
                d = len(old)
                need(all(-d <= a < d for a in new) and sorted(a % d for a in new) == list(range(d)), "every axis once")
                new = [old[a] for a in new]
            need(size(new) == size(old), "the same number of cells")
        else:
            need(word == "glue" and len(rest) >= 3 and all(0 <= i < r for i in rest[1:]), "an axis and two or more sheets")
            parts = [made[i] for i in rest[1:]]
            d = len(parts[0])
            need(-d <= rest[0] < d and all(len(p) == d for p in parts), "sheets with the same number of axes")
            axis = rest[0] % d
            need(all(p[q] == parts[0][q] for p in parts for q in range(d) if q != axis), "the other sizes are equal")
            new = parts[0][:]
            new[axis] = sum(p[axis] for p in parts)
        need(1 <= len(new) <= 5 and all(s >= 1 for s in new) and size(new) <= 60000, "1 to 5 axes, at most 60000 cells")
        made.append(new)
    lasts += size(made[-1])
    ints(size(made[-1]), -100, 100)
need(leaves <= 60000 and lasts <= 60000, "at most 60000 cells in all")

need(AT == len(DATA), "extra lines at the end")
