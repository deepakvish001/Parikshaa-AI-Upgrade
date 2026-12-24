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


n, m, a, b = ints(4, 0, 10**9)
need(1 <= n <= 10**5 and m <= 6 * 10**4 and a >= 1 and b >= 1, "sizes")
s = line().strip()
need(len(s) == n and set(s) <= {"R", "B"}, "colours")
after = [[] for _ in range(n + 1)]
waiting = [0] * (n + 1)
seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v and (u, v) not in seen, "bad rule")
    seen.add((u, v))
    after[u].append(v)
    waiting[v] += 1
stack = [g for g in range(1, n + 1) if not waiting[g]]
done = 0
while stack:
    g = stack.pop()
    done += 1
    for v in after[g]:
        waiting[v] -= 1
        if not waiting[v]:
            stack.append(v)
need(done == n, "the rules have a circle")

need(AT == len(DATA), "extra lines at the end")
