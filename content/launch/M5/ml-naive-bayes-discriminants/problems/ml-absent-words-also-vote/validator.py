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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n V K m alpha")
    n, V, K, m = [int(x) for x in head[:4]]
    need(1 <= n <= 4000 and 1 <= V <= 50 and 1 <= K <= 6 and 1 <= m <= 1000, "sizes")
    need(0.01 <= float(head[4]) <= 10, "alpha from 0.01 to 10")
    total += (n + m) * V
    seen = set()
    for _ in range(n):
        row = ints(V + 1, 0, 5)
        need(row[0] < K and max(row[1:]) <= 1, "a folder, then 0 or 1")
        seen.add(row[0])
    need(len(seen) == K, "every folder has a training SMS")
    for _ in range(m):
        ints(V, 0, 1)
need(total <= 250000, "the table sizes add to at most 250000")

need(AT == len(DATA), "extra lines at the end")
