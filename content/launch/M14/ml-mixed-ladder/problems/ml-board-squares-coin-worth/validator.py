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
    need(len(head) == 4, "n small big keep")
    n, small, big, keep = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(2 <= n <= 500 and 1 <= small <= big <= 12 and 0 <= keep <= 0.999, "the first line is in range")
    total += n
    to = ints(n, 0, n - 1)
    need(to[-1] == n - 1, "the last square carries nowhere")
    ints(n, -100, 100)
    row = line().split()
    need(len(row) == n and all(0 <= float(v) <= 1 for v in row), "n chances from 0 to 1")
need(total <= 1000, "the sum of n is at most 1000")

need(AT == len(DATA), "extra lines at the end")
