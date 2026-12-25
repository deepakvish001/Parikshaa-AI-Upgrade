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


g = ints(1, 1, 6 * 10**4)[0]
left = 6 * 10**4
for _ in range(g):
    row = list(map(int, line().split()))
    need(len(row) >= 3 and 1 <= row[0] <= left and len(row) == 1 + 2 * row[0], "a letter is c and c pairs")
    need(all(-10**4 <= v <= 10**4 for v in row[1:]), "moves are between -10000 and 10000")
    left -= row[0]

need(AT == len(DATA), "extra lines at the end")
