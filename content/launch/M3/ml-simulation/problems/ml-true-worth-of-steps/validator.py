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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    m, k = ints(2, 1, 80)
    need(m <= 6 and k >= 2, "m is at most 6 and k at least 2")
    total += m * k * k
    need(len(set(ints(k, -100, 100))) > 1, "f is not constant")
    sums = None
    for _ in range(m):
        T = [ints(k, 0, 1000) for _ in range(k)]
        w = [sum(row) for row in T]
        need(min(w) > 0 and w == [sum(col) for col in zip(*T)], "row and column sums agree")
        need(sums is None or w == sums, "all tables share the row sums")
        sums = w
        seen, todo = {0}, [0]
        while todo:
            i = todo.pop()
            for j in range(k):
                if T[i][j] and j not in seen:
                    seen.add(j)
                    todo.append(j)
        need(len(seen) == k, "every area can be reached")
need(total <= 40000, "the sum of m k k is at most 40000")

need(AT == len(DATA), "extra lines at the end")
