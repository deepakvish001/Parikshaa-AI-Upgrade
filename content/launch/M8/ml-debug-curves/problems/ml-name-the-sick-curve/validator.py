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
    need(len(head) == 5, "five numbers start a case")
    r, n, limit = int(head[0]), int(head[1]), int(head[2])
    jump, share = float(head[3]), float(head[4])
    need(1 <= r <= 2000 and 2 <= n <= 2000 and 1 <= limit <= 1000, "r, n or limit out of range")
    need(1 < jump <= 10 and 0 < share < 1 and jump * 8 % 1 == 0 and share * 8 % 1 == 0, "jump or share out of range")
    total += r * n
    for _ in range(r):
        row = line().split()
        need(len(row) == n, "n losses in a row")
        for v in row:
            if v not in ("nan", "inf"):
                need(0 <= float(v) <= 100000 and float(v) * 64 % 1 == 0, "a loss is a multiple of 1/64 up to 100000")
need(total <= 40000, "at most 40000 losses")

need(AT == len(DATA), "extra lines at the end")
