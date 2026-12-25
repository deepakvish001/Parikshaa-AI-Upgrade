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


n, m = ints(2)
need(1 <= n <= 200 and 0 <= m <= 2000, "n or m out of range")
after = [[] for _ in range(n + 1)]
into = [0] * (n + 1)
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (a, b) not in seen, "bad or repeated rule")
    seen.add((a, b))
    after[a].append(b)
    into[b] += 1
queue = [v for v in range(1, n + 1) if not into[v]]
for x in queue:
    for y in after[x]:
        into[y] -= 1
        if not into[y]:
            queue.append(y)
need(len(queue) == n, "the rules form a cycle")

need(AT == len(DATA), "extra lines at the end")
