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
doors = size = 0
for _ in range(cases):
    head = line().split()
    need(len(head) == 6, "T, d, K, lag, alpha, ridge")
    T, d, K, lag = (int(v) for v in head[:4])
    alpha, ridge = float(head[4]), float(head[5])
    need(1 <= T <= 5000 and 1 <= d <= 40 and 1 <= K <= 20 and 0 <= lag <= 5000, "a size is out of range")
    need(0 <= alpha <= 10 and 0.1 <= ridge <= 100, "alpha or ridge out of range")
    doors += T
    size += T * (d + K)
    for _ in range(T):
        row = [float(v) for v in line().split()]
        need(len(row) == d + K, "d + K numbers a door")
        need(all(-3 <= v <= 3 for v in row[:d]) and all(0 <= v <= 5 for v in row[d:]), "a number out of range")
need(doors <= 5000 and size <= 150000, "too many doors or numbers")

need(AT == len(DATA), "extra lines at the end")
