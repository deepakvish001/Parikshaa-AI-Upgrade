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
    need(len(head) == 3, "m, n and mark")
    m, n, mark = int(head[0]), int(head[1]), float(head[2])
    need(1 <= m <= 5000 and 1 <= n <= 100000 and -1001 <= mark <= 1001, "m, n and mark in the limits")
    total += m
    rewards = ints(m, -1000, 1000)
    weights = ints(m, 0, 100000)
    need(sum(weights) > 0, "at least one weight is above 0")
    by = {}
    for r, w in zip(rewards, weights):
        if w:
            by[r] = by.get(r, 0) + w
    keys = sorted(by)
    need(len(keys) > 1 or abs(mark - keys[0]) > 0.000001, "with one reward the mark is not that reward")
    if mark >= keys[-1]:
        continue
    need(mark < keys[-1] - 0.000001, "the mark is not just below the highest reward")
    tail, run = [], 0
    for a, b in zip(keys, keys[1:]):
        run += by[a]
        tail.append((b - a, run / sum(weights)))
    f = lambda k: keys[-1] - sum(g * c ** k for g, c in tail)
    low, high = 0, 100000
    need(f(high) >= mark, "the fourth answer is at most 100000")
    while high - low > 1:
        mid = (low + high) // 2
        if f(mid) >= mark:
            high = mid
        else:
            low = mid
    need(f(high) > mark + 0.000001 and (low == 0 or f(low) < mark - 0.000001), "no mean is too close to the mark")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
