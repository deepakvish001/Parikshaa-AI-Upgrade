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
    need(len(head) == 3, "three numbers start a case")
    n, patience, gain = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 40000 and 1 <= patience <= 40000, "n or patience out of range")
    need(0 <= gain <= 10 and gain * 64 % 1 == 0, "gain is a multiple of 1/64 up to 10")
    total += n
    for _ in range(2):
        row = [float(v) for v in line().split()]
        need(len(row) == n and all(0 <= v <= 1000 and v * 64 % 1 == 0 for v in row), "n losses, multiples of 1/64 up to 1000")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
