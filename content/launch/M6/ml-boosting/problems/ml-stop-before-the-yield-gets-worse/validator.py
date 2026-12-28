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
    need(len(head) == 4, "K R patience gain")
    k, r, patience, gain = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= k <= 2000 and 1 <= r <= 5000 and 1 <= patience <= 5000 and 0 <= gain <= 100, "sizes in range")
    total += k * r
    for _ in range(k):
        row = line().split()
        need(len(row) == r, "R errors in a run")
        need(all(v in ("nan", "inf", "-inf") or 0 <= float(v) <= 10000 for v in row), "an error is 0 to 10000, nan, inf or -inf")
need(total <= 100000, "the sum of K * R is at most 100000")

need(AT == len(DATA), "extra lines at the end")
