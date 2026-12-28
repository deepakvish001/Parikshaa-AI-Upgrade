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
for _ in range(t):
    H, W, C, B, D, K, P, N = ints(8, 0, 100000)
    need(min(H, W, C, B, D, N) >= 1, "all numbers but P are at least 1")
    need(C <= 100 and N <= 100, "C and N are at most 100")
    need(B <= 128 and D <= 6, "B is at most 128 and D at most 6")
    need(K in (1, 3, 5, 7) and 2 * P <= K - 1, "K is 1, 3, 5 or 7 and P at most (K - 1) / 2")

need(AT == len(DATA), "extra lines at the end")
