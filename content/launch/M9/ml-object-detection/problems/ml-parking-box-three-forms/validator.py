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
forms = ("corners", "centre", "corner_size")
for _ in range(t):
    head = line().split()
    need(len(head) == 5 and head[1] in forms and head[2] in forms, "n, two forms, width, height")
    n, W, H = int(head[0]), int(head[3]), int(head[4])
    need(1 <= n <= 12000 and 1 <= W <= 4000 and 1 <= H <= 4000, "sizes in range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == 4 and all(-9000 <= float(x) <= 9000 for x in row), "four numbers from -9000 to 9000")
need(total <= 12000, "the sum of n is at most 12000")

need(AT == len(DATA), "extra lines at the end")
