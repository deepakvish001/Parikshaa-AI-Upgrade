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


def floats(count, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(lo <= x <= hi for x in row), "a row of %d numbers in range" % count)
    return row


for _ in range(t):
    n, most, tol = floats(3, 0.00000001, 15000)
    need(n == int(n) >= 1 and most == int(most) and 1 <= most <= 50 and tol <= 0.1, "n, most and tol are in range")
    total += n
    fx, fy, cx, cy = floats(4, 0, 3000)
    need(min(fx, fy) >= 50, "fx and fy are at least 50")
    k1, k2, p1, p2, k3 = floats(5, -0.5, 0.5)
    need(max(abs(p1), abs(p2)) <= 0.05, "p1 and p2 are small")
    for _ in range(int(n)):
        u, v = floats(2, -3000, 6000)
        a, b = (u - cx) / fx, (v - cy) / fy
        x, y = a, b
        for _ in range(int(most)):
            s = x * x + y * y
            g = 1 + s * (k1 + s * (k2 + s * k3))
            need(0.3 <= g <= 4, "g stays from 0.3 to 4")
            nx, ny = (a - 2 * p1 * x * y - p2 * (s + 2 * x * x)) / g, (b - p1 * (s + 2 * y * y) - 2 * p2 * x * y) / g
            done = abs(nx - x) < tol and abs(ny - y) < tol
            x, y = nx, ny
            if done:
                break
need(total <= 15000, "the sum of n is at most 15000")

need(AT == len(DATA), "extra lines at the end")
