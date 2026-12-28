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
    row = line().split()
    need(len(row) == 4 and row[0].isdigit() and row[1].isdigit(), "H W sigma s")
    H, W, sigma, s = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= H <= 400 and 1 <= W <= 400, "a side is 1 to 400")
    need(0.3 <= sigma <= 10 and abs(sigma * 10 - round(sigma * 10)) < 1e-9, "sigma is 0.3 to 10 with 1 decimal")
    need(0 <= s <= 1, "s is 0 to 1")
    total += H * W
    for _ in range(H):
        ints(W, 0, 255)
need(total <= 60000, "at most 60000 pixels")

need(AT == len(DATA), "extra lines at the end")
