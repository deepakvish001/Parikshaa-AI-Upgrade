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
cube = table = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "S, A, T and gamma")
    S, A, T, g = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= S <= 100 and 1 <= A <= 6 and 1 <= T <= 500 and 0 <= g <= 1, "S, A, T or gamma is out of range")
    cube += S * S * A
    table += S * T
    ints(T, 0, 5)
    for _ in range(S * A):
        need(sum(ints(S, 0, 100)) == 100, "the percents add up to 100")
    for _ in range(S):
        ints(A, -20, 20)
    ints(S, -1000, 1000)
need(cube <= 60000 and table <= 50000, "the sums of S * S * A and S * T are bounded")

need(AT == len(DATA), "extra lines at the end")
