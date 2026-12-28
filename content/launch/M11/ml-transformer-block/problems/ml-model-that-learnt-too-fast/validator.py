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
    B, T, V, pad = ints(4, 0, 500)
    need(1 <= B <= 200 and 1 <= T <= 200 and 2 <= V <= 500 and pad < V, "a size is out of range")
    total += B * T * V
    for _ in range(B):
        row = ints(T, 0, V - 1)
        first = row.index(pad) if pad in row else T
        need(all(x == pad for x in row[first:]), "pad stands only at the end")
    for _ in range(B * T):
        row = line().split()
        need(len(row) == V and all(-1000 <= float(x) <= 1000 for x in row), "V scores from -1000 to 1000")
need(total <= 100000, "the sum of B * T * V is at most 100000")

need(AT == len(DATA), "extra lines at the end")
