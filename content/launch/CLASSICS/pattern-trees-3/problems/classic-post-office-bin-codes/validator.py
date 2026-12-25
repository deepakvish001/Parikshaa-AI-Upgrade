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


n = ints(1, 1, 5 * 10**4)[0]
ints(n, 0, 9)
kids = [None] * (n + 1)
seen = set()
for i in range(1, n + 1):
    kids[i] = ints(2, 0, n)
    for k in kids[i]:
        if k:
            need(k != 1, "bin 1 cannot be below another bin")
            need(k not in seen, f"bin {k} is below two places")
            seen.add(k)
todo, reached = [1], 1
while todo:
    for k in kids[todo.pop()]:
        if k:
            reached += 1
            todo.append(k)
need(reached == n, "the bins must form one tree")

need(AT == len(DATA), "extra lines at the end")
