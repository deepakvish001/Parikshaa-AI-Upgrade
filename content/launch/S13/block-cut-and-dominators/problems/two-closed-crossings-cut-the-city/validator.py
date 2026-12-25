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


n, m = ints(2, 1)
need(2 <= n <= 30000 and m <= 60000, "n or m is out of range")
out, seen = [[] for _ in range(n + 1)], set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v and (u, v) not in seen, "a road is given twice or joins a crossing to itself")
    seen.add((u, v))
    out[u].append(v)
reached, todo = {1}, [1]
while todo:
    for x in out[todo.pop()]:
        if x not in reached:
            reached.add(x)
            todo.append(x)
need(n in reached, "there is no route from the depot to the airport")

need(AT == len(DATA), "extra lines at the end")
