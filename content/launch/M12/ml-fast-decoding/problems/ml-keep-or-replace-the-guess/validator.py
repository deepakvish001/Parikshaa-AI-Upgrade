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
    B, k, V = ints(3, 1, 5000)
    need(k <= 8 and V <= 1000, "k at most 8 and V at most 1000")
    total += B * (2 * k + 1) * V
    for _ in range(B):
        rows = [ints(V, 0, 1000) for _ in range(2 * k + 1)]
        need(all(sum(row) >= 1 for row in rows), "every row has a positive sum")
        guess = ints(k, 0, V - 1)
        need(all(rows[k + 1 + i][x] > 0 for i, x in enumerate(guess)), "a guess has a positive weight in Q")
        us = line().split()
        need(len(us) == k and all(0 <= float(x) <= 0.9999 for x in us), "k numbers u")
        need(0 <= float(line()) <= 0.9999, "r from 0 to 0.9999")
need(total <= 200000, "the sum of B times (2k + 1) times V is at most 200000")

need(AT == len(DATA), "extra lines at the end")
