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
    need(len(head) == 3, "m, n and gain")
    m, n, gain = int(head[0]), int(head[1]), float(head[2])
    need(1 <= m <= 200 and 1 <= n <= 200 and 0.1 <= gain <= 10, "m, n or gain is out of range")
    total += m * n
    rows = []
    for _ in range(m + 1):
        r = [float(v) for v in line().split()]
        need(len(r) == n and all(-100 <= v <= 100 for v in r), "n numbers from -100 to 100")
        rows.append(r)
    rows.pop()
    done = []
    for v in (rows if m < n else [list(c) for c in zip(*rows)]):
        for q in done + done:
            s = sum(a * b for a, b in zip(v, q))
            v = [a - s * b for a, b in zip(v, q)]
        size = sum(a * a for a in v) ** 0.5
        need(size >= 0.01, "a vector depends on the earlier ones")
        done.append([a / size for a in v])
need(total <= 30000, "the sum of m times n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
