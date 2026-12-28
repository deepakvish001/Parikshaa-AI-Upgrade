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


import math
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3 and head[0].isdigit() and 1 <= int(head[0]) <= 5000, "E, alpha, beta")
    e, alpha, beta = int(head[0]), float(head[1]), float(head[2])
    need(0.001 <= alpha <= 0.4 and 0.001 <= beta <= 0.4, "alpha or beta out of range")
    high, low = math.log((1 - beta) / alpha), math.log(beta / (1 - alpha))
    longest = 0
    for _ in range(e):
        row = line().split()
        need(len(row) == 3 and set(row[2]) <= {"0", "1"} and len(row[2]) <= 20000, "p, q and digits")
        p, q = float(row[0]), float(row[1])
        need(0.01 <= p <= 0.99 and 0.01 <= q <= 0.99 and p != q, "p or q out of range")
        a, b = math.log(q / p), math.log((1 - q) / (1 - p))
        longest = max(longest, len(row[2]))
        s = 0.0
        for c in row[2]:
            s += a if c == "1" else b
            need(abs(s - high) > 1e-9 and abs(s - low) > 1e-9, "a score lies on a limit")
    total += e * longest
need(total <= 400000, "the sum of E times T is at most 400000")

need(AT == len(DATA), "extra lines at the end")
