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
cellsum = sn = sw = 0
for _ in range(t):
    V, n = ints(2, 1, 20000)
    need(V <= 150, "V is at most 150")
    cellsum += (V + 1) ** 2
    sn += n
    need(cellsum <= 40000 and sn <= 20000, "the sums are in their limits")
    for _ in range(V + 1):
        row = [float(x) for x in line().split()]
        need(len(row) == V + 1 and all(0 <= x <= 1 for x in row), "V + 1 probabilities")
        need(abs(sum(row) - 1) <= 0.001, "a row adds up to 1")
    for _ in range(n):
        row = [int(x) for x in line().split()]
        need(len(row) >= 1 and row[0] == len(row) - 1, "a message starts with its length")
        need(all(0 <= x < V for x in row[1:]), "a word is from 0 to V - 1")
        sw += row[0]
need(sw <= 100000, "at most 100000 words")

need(AT == len(DATA), "extra lines at the end")
