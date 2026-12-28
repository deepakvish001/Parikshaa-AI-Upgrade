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
    row = line().split()
    need(len(row) == 4, "V alpha low high")
    V, alpha, low, high = int(row[0]), float(row[1]), int(row[2]), int(row[3])
    need(1 <= V <= 2000 and 0.01 <= alpha <= 1000 and 0 <= low <= high <= 100, "V, alpha, low or high out of range")
    K, M = ints(2, 1, 5000)
    for _ in range(K + M):
        page = [int(x) for x in line().split()]
        need(len(page) >= 2 and page[0] == len(page) - 1, "a page is its length and its words")
        need(all(0 <= w < V for w in page[1:]), "a word is from 0 to V - 1")
        total += page[0]
need(total <= 150000, "at most 150000 words")

need(AT == len(DATA), "extra lines at the end")
