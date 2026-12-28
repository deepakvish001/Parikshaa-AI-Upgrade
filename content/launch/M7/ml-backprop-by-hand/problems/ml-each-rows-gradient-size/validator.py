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
    n, L, limit = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 20000 and 1 <= L <= 8 and 0.01 <= limit <= 1000, "a number is out of range")
    size = ints(L + 1, 1, 100)
    blocks = [(n, size[0])]
    total += n * size[0]
    for l in range(L):
        blocks += [(size[l], size[l + 1]), (1, size[l + 1])]
        total += size[l] * size[l + 1]
    for rows, cols in blocks:
        for _ in range(rows):
            row = [float(v) for v in line().split()]
            need(len(row) == cols, "a row has the wrong length")
            need(all(abs(v) <= 100 for v in row), "a number is out of range")
    ints(n, 0, size[-1] - 1)
need(total <= 110000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")
