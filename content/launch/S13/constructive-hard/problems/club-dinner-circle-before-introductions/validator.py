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


n, m, q = ints(3, 0, 19900)
need(3 <= n <= 200, "n is from 3 to 200")
need(n <= m <= n * (n - 1) // 2 and q <= n - 1, "m or q is out of range")
friend = [[False] * (n + 1) for _ in range(n + 1)]
known = [0] * (n + 1)
for _ in range(m):
    x, y = ints(2, 1, n)
    need(x != y and not friend[x][y], "a friendship is given twice or with oneself")
    friend[x][y] = friend[y][x] = True
    known[x] += 1
    known[y] += 1
group = list(range(n + 1))
count = [0] * (n + 1)


def top(x):
    while group[x] != x:
        x = group[x]
    return x


for _ in range(q):
    x, y = ints(2, 1, n)
    need(friend[x][y], "partners must be friends")
    need(top(x) != top(y), "the partner pairs close a ring or repeat")
    group[top(x)] = top(y)
    count[x] += 1
    count[y] += 1
need(max(count) <= 2, "a member has more than two partners")
todo = list(range(1, n + 1))
while todo:
    x = todo.pop()
    for y in range(1, n + 1):
        if y != x and not friend[x][y] and known[x] + known[y] >= n + q:
            friend[x][y] = friend[y][x] = True
            known[x] += 1
            known[y] += 1
            todo += [x, y]
            break
need(min(known[1:]) == n - 1, "the introductions do not make everybody friends")

need(AT == len(DATA), "extra lines at the end")
