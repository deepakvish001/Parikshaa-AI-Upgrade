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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "S, A and gamma")
    S, A, g = int(head[0]), int(head[1]), float(head[2])
    need(1 <= S <= 60 and 1 <= A <= 5 and 0 <= g <= 0.99, "S, A or gamma is out of range")
    total += S * A
    for _ in range(S * A):
        need(sum(ints(S, 0, 100)) == 100, "the percents add up to 100")
    for _ in range(S):
        ints(A, -100, 100)
need(total <= 2000, "the sum of S * A is at most 2000")

need(AT == len(DATA), "extra lines at the end")
