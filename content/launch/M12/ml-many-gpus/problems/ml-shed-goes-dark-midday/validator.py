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
    n, d, G, S, E = [int(x) for x in head[:5]]
    need(1 <= n <= 20000 and 1 <= d <= 6 and 1 <= G <= 20000 and 1 <= S <= 64 and 1 <= E <= 3000, "sizes in range")
    need(0.001 <= float(head[5]) <= 0.3, "lr in range")
    total += n
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == d + 1 and all(-1 <= x <= 1 for x in row[:d]) and -100 <= row[d] <= 100, "a row in range")
    events = []
    for _ in range(E):
        step, shed, kind = ints(3, 0, 5000)
        need(step >= 1 and shed < S and kind <= 1, "an event in range")
        events.append((step, 1 - kind, shed))
    here = set()
    for step, dark, shed in sorted(events):
        need((shed in here) == (dark == 1), "a shed joins when away and goes dark when present")
        here ^= {shed}
    need(len(here) > 0, "a shed is present at the end")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
