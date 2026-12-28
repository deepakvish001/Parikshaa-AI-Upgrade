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


cases = ints(1, 1, 60)[0]
rounds = size = 0
for _ in range(cases):
    head = line().split()
    need(len(head) == 3, "k, T and c")
    k, T, c = int(head[0]), int(head[1]), float(head[2])
    need(1 <= k <= 100 and 1 <= T <= 20000 and 0 <= c <= 20, "k, T or c out of range")
    rounds += T
    size += k * T
    for _ in range(k):
        ints(T, 0, 10)
need(rounds <= 20000 and size <= 200000, "too many rounds or marks")

need(AT == len(DATA), "extra lines at the end")
