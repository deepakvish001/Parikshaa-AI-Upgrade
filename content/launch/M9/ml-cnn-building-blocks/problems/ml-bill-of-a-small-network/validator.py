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
for _ in range(t):
    c, h, w, q = ints(4, 1, 4096)
    need(max(h, w) <= 2048 and q <= 40, "sides up to 2048 and at most 40 layers")
    flat = False
    for _ in range(q):
        row = line().split()
        need(row and row[0] in ("conv", "pool", "dense") and all(x.isdigit() for x in row[1:]), "a known layer")
        v = [int(x) for x in row[1:]]
        need(len(v) == {"conv": 5, "pool": 2, "dense": 2}[row[0]], "the right count of numbers")
        if row[0] == "dense":
            need(1 <= v[0] <= 4096 and v[1] <= 1, "dense numbers")
            flat = True
            continue
        need(not flat, "only dense layers follow a dense layer")
        if row[0] == "conv":
            need(1 <= v[0] <= 4096 and v[4] <= 1 and v[3] <= 5, "conv numbers")
            k, s, p = v[1:4]
        else:
            k, s, p = v[0], v[1], 0
        need(1 <= min(k, s) and max(k, s) <= 11, "window and stride from 1 to 11")
        need(min(h, w) + 2 * p >= k, "the window fits")
        h, w = (h + 2 * p - k) // s + 1, (w + 2 * p - k) // s + 1

need(AT == len(DATA), "extra lines at the end")
