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


d = ints(1, 1, 1000)[0]
total = 0
for _ in range(d):
    row = list(map(int, line().split()))
    need(len(row) >= 2 and row[0] == len(row) - 1 and row[0] % 2 == 1, "bad page size")
    p = row[1:]
    total += len(p)
    need(all(1 <= v <= 10**6 for v in p), "token out of range")
    need(all(p[i] <= p[i + 1] for i in range(len(p) - 1)), "page not sorted")
    count = {}
    for v in p:
        count[v] = count.get(v, 0) + 1
    need(sorted(count.values()).count(1) == 1 and all(c in (1, 2) for c in count.values()), "not pairs and one single")
need(total <= 80000, "too many tokens")
q = ints(1, 1, 40000)[0]
ints(q, 1, d)

need(AT == len(DATA), "extra lines at the end")
