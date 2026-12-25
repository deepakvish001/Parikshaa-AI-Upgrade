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


def tree(n, extra):
    boss = list(range(n + 1))

    def find(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    tracks = []
    for _ in range(n - 1):
        row = ints(2 + extra, 1)
        a, b = row[0], row[1]
        need(a <= n and b <= n and a != b, "a track joins two different junctions from 1 to n")
        need(find(a) != find(b), "the tracks must not make a ring")
        boss[find(a)] = find(b)
        tracks.append(row)
    return tracks


n, q = ints(2, 1)
need(2 <= n <= 30000 and q <= 15000, "n or q is out of range")
for row in tree(n, 1):
    need(row[2] <= 1000000, "a length is at most 1000000")
total = 0
for _ in range(q):
    row = ints(None, 1)
    k = row[0]
    need(k >= 2 and k % 2 == 0 and len(row) == k + 1, "k is even and followed by k junctions")
    need(len(set(row[1:])) == k and max(row[1:]) <= n, "the pumps are different junctions")
    total += k
need(total <= 30000, "the sum of k is too large")

need(AT == len(DATA), "extra lines at the end")
