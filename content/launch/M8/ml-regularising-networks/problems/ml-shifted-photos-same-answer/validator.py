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
    n, height, width, pad, views, classes = ints(6, 0, 200)
    need(1 <= n and 1 <= height <= 32 and 1 <= width <= 32, "photo sizes")
    need(pad <= 40 and 1 <= views <= 16 and 2 <= classes <= 10, "pad, views and classes")
    total += n * views * height * width
    for _ in range(n):
        ints(height * width, 0, 255)
    for _ in range(n):
        plan = ints(3 * views, 0, 80)
        for a in range(views):
            top, left, flip = plan[3 * a:3 * a + 3]
            need(top <= 2 * pad and left <= 2 * pad and flip <= 1, "the window lies in the padded photo")
    for size, count in ((height * width, classes), (classes, 1)):
        for _ in range(count):
            row = [float(v) for v in line().split()]
            need(len(row) == size and all(-50 <= v <= 50 for v in row), "weights and biases")
need(total <= 60000, "at most 60000 view pixels")

need(AT == len(DATA), "extra lines at the end")
