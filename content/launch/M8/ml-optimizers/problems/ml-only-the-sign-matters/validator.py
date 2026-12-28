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
    need(len(head) == 6, "six numbers")
    T, d = int(head[0]), int(head[1])
    lr, mix, hold, decay = [float(x) for x in head[2:]]
    need(1 <= T <= 20000 and 1 <= d <= 20000, "sizes")
    need(0.001 <= lr <= 1 and 0 <= mix <= 0.99 and 0 <= hold <= 0.999 and 0 <= decay <= 1, "settings")
    total += T * d
    row = line().split()
    need(len(row) == d and all(-100 <= float(x) <= 100 for x in row), "d starts")
    m = [0.0] * d
    for step in range(T):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-100 <= x <= 100 for x in row), "d gradients")
        for i in range(d):
            a, b = mix * m[i], (1 - mix) * row[i]
            need((a == 0 and b == 0) or abs(a + b) > 1e-9, "c is too close to 0")
            m[i] = hold * m[i] + (1 - hold) * row[i]
need(total <= 40000, "the sum of T * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
