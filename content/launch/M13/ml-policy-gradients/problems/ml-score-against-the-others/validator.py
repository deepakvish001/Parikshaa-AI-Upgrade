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
    n, T, v = ints(3, 1, 20000)
    need(2 <= v <= 50, "V lies between 2 and 50")
    total += n * T * v
    for _ in range(n):
        g, r = line().split()
        need(0 <= int(g) <= 10 ** 9 and abs(float(r)) <= 100, "a stall number or a mark is out of range")
        tokens = ints(T, -1, v - 1)
        mask = ints(T, 0, 1)
        need(all(k >= 0 for k, m in zip(tokens, mask) if m), "a place that counts needs a token")
        for _ in range(T):
            row = line().split()
            need(len(row) == v and all(abs(float(z)) <= 1000 for z in row), "a row of scores is wrong")
need(total <= 40000, "the sum of N * T * V is at most 40000")

need(AT == len(DATA), "extra lines at the end")
