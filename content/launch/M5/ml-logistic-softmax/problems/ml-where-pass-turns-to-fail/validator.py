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
total = people = 0
for _ in range(t):
    head = line().split(" ")
    need(len(head) == 4 and head[0].isdigit() and head[1].isdigit(), "n, d, b and q")
    n, d, b, q = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= n <= 5000 and 1 <= d <= 50, "n up to 5000 and d up to 50")
    need(-10 <= b <= 10 and 0.001 <= q <= 0.999, "b or q is out of range")
    total += n * d
    people += n
    w = [float(x) for x in line().split(" ")]
    need(len(w) == d and all(-10 <= x <= 10 for x in w) and any(x != 0 for x in w), "d weights, not all 0")
    for _ in range(n):
        row = line().split(" ")
        need(len(row) == d and all(-1000 <= float(x) <= 1000 for x in row), "d features from -1000 to 1000")
need(total <= 60000, "the sum of n * d is at most 60000")
need(people <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
