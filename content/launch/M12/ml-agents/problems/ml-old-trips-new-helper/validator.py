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


def reals(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of numbers in range")
    return row


c = ints(1, 1, 60)[0]
total = 0
for _ in range(c):
    head = line().split()
    need(len(head) == 5, "five numbers in the first line of a case")
    E, S, K = [int(x) for x in head[:3]]
    need(1 <= E <= 2000 and 1 <= S <= 20 and 1 <= K <= 20, "E, S or A out of range")
    need(0.01 <= float(head[3]) <= 1 and 1 <= float(head[4]) <= 1000, "gamma or clip out of range")
    for _ in range(S):
        need(abs(sum(reals(K, 0, 1)) - 1) < 1e-6, "a row of the policy adds up to 1")
    n = sum(ints(E, 1, 300))
    total += n
    ints(n, 0, S - 1)
    ints(n, 0, K - 1)
    reals(n, 0.01, 1)
    ints(n, -100, 100)
need(total <= 60000, "at most 60000 steps in all")

need(AT == len(DATA), "extra lines at the end")
