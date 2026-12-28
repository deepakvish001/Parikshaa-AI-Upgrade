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
    head = line().split()
    need(len(head) == 4 and head[0] in ("lecun", "xavier", "he") and head[1] in ("normal", "uniform"), "rule form n_out n_in")
    r, c = int(head[2]), int(head[3])
    need(1 <= r <= 300 and 1 <= c <= 300, "sizes from 1 to 300")
    total += r * c
    lo, hi = (-6, 6) if head[1] == "normal" else (0, 1)
    for _ in range(r):
        row = line().split()
        need(len(row) == c and all(lo <= float(x) <= hi for x in row), "n_in numbers in the range of the form")
need(total <= 40000, "at most 40000 weights in all")

need(AT == len(DATA), "extra lines at the end")
