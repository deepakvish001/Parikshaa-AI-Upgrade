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
words_in, words_out = 0, 0


def table(r, c):
    for _ in range(r):
        row = line().split()
        need(len(row) == c and all(-100 <= float(x) <= 100 for x in row), "a row of numbers from -100 to 100")


for _ in range(t):
    V, d, h, n, M = ints(5, 1, 6000)
    need(2 <= V <= 60 and d <= 8 and h <= 8, "sizes")
    words_in += n
    ints(n, 0, V - 1)
    for _ in range(M):
        row = [int(x) for x in line().split()]
        need(row[0] >= 1 and len(row) == row[0] + 1 and all(0 <= x < V for x in row[1:]), "an ending")
        words_out += row[0]
    table(V, d)
    table(1, d)
    table(3 * d, h)
    table(h, V)
need(words_in <= 3000 and words_out <= 6000, "the sums of lengths")

need(AT == len(DATA), "extra lines at the end")
