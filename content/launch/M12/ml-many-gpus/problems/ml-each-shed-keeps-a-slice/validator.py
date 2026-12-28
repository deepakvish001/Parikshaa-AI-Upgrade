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
    K, P, N = ints(3, 1, 20000)
    need(K <= 200 and P <= 64, "K at most 200, P at most 64")
    total += K * P * N
    need(total <= 100000, "K * P * N is at most 100000 in all")
    conf = [float(x) for x in line().split()]
    need(len(conf) == 5, "five settings")
    lr, b1, b2, eps, clip = conf
    need(0.0001 <= lr <= 1 and 0 <= b1 <= 0.9999 and 0 <= b2 <= 0.9999, "lr, b1, b2 in range")
    need(1e-8 <= eps <= 1 and 0.001 <= clip <= 1000000, "eps, clip in range")
    for _ in range(1 + K * P):
        row = line().split()
        need(len(row) == N and all(-1000 <= float(x) <= 1000 for x in row), "N numbers from -1000 to 1000")

need(AT == len(DATA), "extra lines at the end")
