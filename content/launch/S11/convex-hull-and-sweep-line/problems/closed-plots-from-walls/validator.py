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


n = ints(1, 1, 20000)[0]
flat, tall = {}, {}
for _ in range(n):
    a, b, c, d = ints(4, -10**8, 10**8)
    need((a == c) != (b == d), "a wall is not east-west or north-south")
    if b == d:
        flat.setdefault(b, []).append((min(a, c), max(a, c)))
    else:
        tall.setdefault(a, []).append((min(b, d), max(b, d)))
for lines in (flat, tall):
    for spans in lines.values():
        spans.sort()
        need(all(p[1] < q[0] for p, q in zip(spans, spans[1:])), "two walls of one direction share a point")

need(AT == len(DATA), "extra lines at the end")
