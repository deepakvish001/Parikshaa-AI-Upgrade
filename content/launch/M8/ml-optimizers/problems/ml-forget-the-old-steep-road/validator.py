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
    need(len(head) == 7, "seven numbers")
    T, d, calm = int(head[0]), int(head[1]), int(head[5])
    lr, keep, eps, share = float(head[2]), float(head[3]), float(head[4]), float(head[6])
    need(2 <= T <= 20000 and 1 <= d <= 20000 and 1 <= calm < T, "sizes")
    need(0.001 <= lr <= 1 and 0.1 <= keep <= 0.999 and 0.0001 <= eps <= 1 and 0.1 <= share <= 0.95, "settings")
    total += T * d
    row = line().split()
    need(len(row) == d and all(-100 <= float(x) <= 100 for x in row), "d starts")
    s = [0.0] * d
    goal = [0.0] * d
    for step in range(1, T + 1):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-100 <= x <= 100 for x in row), "d gradients")
        for i in range(d):
            s[i] = keep * s[i] + (1 - keep) * row[i] * row[i]
            r = 1 / (s[i] ** 0.5 + eps)
            if step == calm:
                goal[i] = share * r
            elif step > calm:
                need(abs(r - goal[i]) > 1e-9 * goal[i], "a rate too close to the goal")
need(total <= 40000, "the sum of T * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
