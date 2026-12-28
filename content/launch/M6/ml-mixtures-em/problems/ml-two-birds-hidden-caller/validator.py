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
    need(len(head) == 5, "n, rounds, a, b and q")
    n, rounds = int(head[0]), int(head[1])
    a, b, q = [float(v) for v in head[2:]]
    need(n >= 1 and 1 <= rounds <= 100, "n and rounds in range")
    need(all(0.05 <= v <= 0.95 for v in (a, b, q)) and abs(a - b) > 0.0499, "a, b and q in range, a and b apart")
    total += n
    longs = ints(n, 0, 5000)
    totals = ints(n, 1, 5000)
    need(all(s <= m for s, m in zip(longs, totals)), "long calls are some of the calls")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
