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
for _ in range(t):
    head = line().split()
    product = head == ["matmul"]
    need(product or (len(head) == 2 and head[0] == "concatenate"), "the work is matmul or concatenate and an axis")
    ks = []
    for _ in range(2):
        row = [int(x) for x in line().split()]
        need(1 <= row[0] <= 8 and len(row) == row[0] + 1, "a shape has 1 to 8 axes")
        need(all(1 <= x <= 1000000 for x in row[1:]), "a size is 1 to 1000000")
        ks.append(row[0])
    if product:
        need(ks == [2, 2], "matmul has 2 axes in both shapes")
    else:
        need(-min(ks) <= int(head[1]) < min(ks), "the axis is in both shapes")

need(AT == len(DATA), "extra lines at the end")
