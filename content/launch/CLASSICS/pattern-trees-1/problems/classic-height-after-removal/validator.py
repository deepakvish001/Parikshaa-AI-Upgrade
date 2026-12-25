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


n, q = ints(2, 1, 80000)
need(n >= 2 and q <= 20000, "n at least 2 and q at most 20000")
left, right = [0] * (n + 1), [0] * (n + 1)
for v in range(1, n + 1):
    left[v], right[v] = ints(2, 0, n)
seen = [False] * (n + 1)
seen[1] = True
todo = [1]
for v in todo:
    for c in (left[v], right[v]):
        if c:
            need(not seen[c], f"node {c} has two parents or closes a loop")
            seen[c] = True
            todo.append(c)
need(len(todo) == n, "every node must hang below node 1")
ints(q, 2, n)

need(AT == len(DATA), "extra lines at the end")
