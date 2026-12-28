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
frames = 0


def row(k, lo, hi):
    got = line().split()
    need(len(got) == k and all(lo <= float(x) <= hi for x in got), "K numbers in range")


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "T K beam gamma")
    T, K, beam = (int(x) for x in head[:3])
    need(1 <= T <= 400 and 2 <= K <= 30 and 1 <= beam <= 20 and 0 <= float(head[3]) <= 3, "T, K, beam and gamma")
    frames += T
    for _ in range(K):
        row(K, -5, 5)
    for _ in range(T):
        row(K, -50, 0)
need(frames <= 400, "the sum of T is at most 400")

need(AT == len(DATA), "extra lines at the end")
