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


def nums(m, top):
    row = [float(z) for z in line().split()]
    need(len(row) == m and all(abs(z) <= top for z in row), "%d numbers up to %d" % (m, top))
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 6, "six numbers start a case")
    n, L, phases = map(int, head[:3])
    lr, mu, decay = map(float, head[3:])
    need(1 <= n <= 3000 and 1 <= L <= 5 and 1 <= phases <= 5, "a size is out of range")
    need(0.0001 <= lr <= 0.1 and 0 <= mu <= 0.9 and 0 <= decay <= 1, "lr, mu or decay is out of range")
    total += n
    wide = ints(L + 1, 1, 10)
    need(wide[-1] == 1, "the last width is 1")
    for _ in range(n):
        need(all(abs(z) <= 5 for z in nums(wide[0] + 1, 50)[:-1]), "x is at most 5")
    for l in range(L):
        for _ in range(wide[l]):
            nums(wide[l + 1], 5)
    for _ in range(phases):
        row = ints(L + 1, 0, 40)
        need(row[0] >= 1 and all(z <= 1 for z in row[1:]), "steps and flags")
need(total <= 6000, "at most 6000 rows")

need(AT == len(DATA), "extra lines at the end")
