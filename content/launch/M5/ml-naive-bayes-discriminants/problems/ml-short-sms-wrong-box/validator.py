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
    need(len(head) == 5, "five values in the first line of a case")
    n, V, K, m = (int(x) for x in head[:4])
    need(1 <= K <= 20 and K <= n and 1 <= V <= 2000 and m >= 1, "sizes in range")
    need(0.0001 <= float(head[4]) <= 100, "alpha from 0.0001 to 100")
    total += (n + m) * V
    need(total <= 200000, "at most 200000 counts")
    for _ in range(n):
        ints(V, 0, 1000)
    need(len(set(ints(n, 0, K - 1))) == K, "every box has a learnt message")
    for _ in range(m):
        ints(V, 0, 1000)

need(AT == len(DATA), "extra lines at the end")
