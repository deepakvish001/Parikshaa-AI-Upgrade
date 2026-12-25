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


n = ints(1, 1, 10**5)[0]
ints(n, 0, 9)
if n > 1:
    up = [0, 0] + ints(n - 1, 1, n)
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[up[i]].append(i)
    todo, reached = [1], 1
    while todo:
        for k in kids[todo.pop()]:
            reached += 1
            todo.append(k)
    need(reached == n, "every box must be reached from box 1")

need(AT == len(DATA), "extra lines at the end")
