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


head = line().split()
need(len(head) == 3 and head[1] in ("same", "outer", "full"), "bad first line")
n, q = int(head[0]), int(head[2])
need(1 <= n <= 50 and 0 <= q <= 200, "n or q out of range")
for _ in range(n):
    row = [int(x) for x in line().split()]
    need(len(row) >= 1 and row[0] == len(row) - 1 and row[0] <= 20, "bad row")
    need(all(-1000 <= x <= 1000 for x in row[1:]), "number out of range")
size = {"set": 5, "add": 4, "row": 3, "swap": 4}
for _ in range(q):
    w = line().split()
    need(len(w) >= 3 and w[0] in ("orig", "copy") and w[1] in size and len(w) == size[w[1]], "bad edit")
    need(-1000 <= int(w[-1]) <= 1000, "value out of range")

need(AT == len(DATA), "extra lines at the end")
