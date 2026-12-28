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
    a, b, q = ints(3, 1, 20000)
    need(2 <= a <= 64 and 2 <= b <= 64, "a and b from 2 to 64")
    total += q
    conf = [float(x) for x in line().split()]
    need(len(conf) == 5, "five belt numbers")
    need(0.01 <= min(conf[:2]) and max(conf[:2]) <= 1000, "speeds in range")
    need(0 <= min(conf[2:]) and max(conf[2:4]) <= 1000 and conf[4] <= 10, "starts and add in range")
    row = [float(x) for x in line().split()]
    need(len(row) == q and all(0.1 <= x <= 1000000 for x in row), "q loads in range")
need(total <= 20000, "the sum of q is at most 20000")

need(AT == len(DATA), "extra lines at the end")
