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
    need(len(head) == 3, "three numbers start a case")
    k, d, lr = int(head[0]), int(head[1]), float(head[2])
    need(1 <= k <= 1000 and 1 <= d <= 6 and 0.0001 <= lr <= 4, "k, d or lr out of range")
    w = [float(v) for v in line().split()]
    need(len(w) == d and all(abs(v) <= 20 for v in w), "d weights up to 20")
    for _ in range(k):
        m = ints(1, 1, 5000)[0]
        total += m
        for _ in range(m):
            row = line().split()
            need(len(row) == d + 1 and row[-1] in ("0", "1"), "d features and a label")
            x = [float(v) for v in row[:-1]]
            need(all(abs(v) <= 3 for v in x), "a feature is at most 3")
            need(lr * sum(v * v for v in x) <= 4 + 1e-9, "lr is too large for a row")
need(total <= 10000, "at most 10000 trains")

need(AT == len(DATA), "extra lines at the end")
