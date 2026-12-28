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
total = steps = 0
for _ in range(t):
    n, d, size, epochs = ints(4, 1, 5000)
    need(d <= 6 and size <= n and epochs <= 30, "a size is out of range")
    plan = line().split()
    need(len(plan) == 4, "four numbers make a plan")
    base, warm, every, gamma = float(plan[0]), int(plan[1]), int(plan[2]), float(plan[3])
    need(0.0001 <= base <= 1 and 0 <= warm <= 10 and 1 <= every <= 10 and 0.1 <= gamma <= 1, "the plan is out of range")
    w = [float(v) for v in line().split()]
    need(len(w) == d and all(abs(v) <= 10 for v in w), "d starting weights")
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(abs(v) <= 3 for v in row[:-1]) and abs(row[-1]) <= 100, "a day is wrong")
        need(base * sum(v * v for v in row[:-1]) <= 1 + 1e-9, "base is too large for a day")
    total += n
    steps += epochs * -(-n // size)
need(total <= 5000, "the sum of n is at most 5000")
need(steps <= 20000, "at most 20000 steps")

need(AT == len(DATA), "extra lines at the end")
