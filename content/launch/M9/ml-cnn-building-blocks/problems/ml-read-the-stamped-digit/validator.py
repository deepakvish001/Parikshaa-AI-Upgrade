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


K, H, W, n, m = ints(5, 1, 500)
need(2 <= K <= 5 and 8 <= min(H, W) and max(H, W) <= 12, "K from 2 to 5, sides from 8 to 12")
need(20 <= n <= 500 and 4 <= m <= 400, "n from 20 to 500, m from 4 to 400")
seen = [0] * K
for i in range(n + m):
    row = line().split()
    if i < n:
        need(len(row) == 2 and row[0] in [str(k) for k in range(K)], "a digit and an image")
        seen[int(row[0])] += 1
    else:
        need(len(row) == 1, "only an image")
    need(len(row[-1]) == H * W and row[-1].isdigit() and row[-1].isascii(), "an image is H * W figures")
need(min(seen) >= 10, "every digit has at least 10 known scans")

need(AT == len(DATA), "extra lines at the end")
