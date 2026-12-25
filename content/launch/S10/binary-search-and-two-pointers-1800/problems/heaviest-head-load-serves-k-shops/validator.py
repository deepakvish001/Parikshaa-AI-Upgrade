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


first = line().split()
n, m, s, k, T = map(int, first)
need(2 <= n <= 10**4 and 1 <= m <= 3 * 10**4 and 1 <= k <= s <= n - 1 and 1 <= T <= 10**15, "sizes out of range")
shops = ints(s, 2, n)
need(len(set(shops)) == s, "shops repeat")
for _ in range(m):
    u, v, length, cap = ints(4, 1, 10**9)
    need(u <= n and v <= n and u != v and length <= 10**6, "bad lane")

need(AT == len(DATA), "extra lines at the end")
