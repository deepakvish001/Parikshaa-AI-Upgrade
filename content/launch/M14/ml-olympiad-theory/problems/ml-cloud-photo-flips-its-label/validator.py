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
    k, d, y = ints(3, 0, 20000)
    need(2 <= k <= 200 and d >= 1 and y < k, "k from 2 to 200, d at least 1, y below k")
    total += k * d
    x = ints(d, 0, 255)
    score = []
    for _ in range(k):
        row = ints(d + 1, -10 ** 10, 10 ** 10)
        need(all(-999 <= q <= 999 for q in row[:d]), "a weight is from -999 to 999")
        score.append(sum(p * q for p, q in zip(row, x)) + row[d])
    need(score[y] == max(score), "class y has the largest score")
need(total <= 150000, "the sum of k * d is at most 150000")

need(AT == len(DATA), "extra lines at the end")
