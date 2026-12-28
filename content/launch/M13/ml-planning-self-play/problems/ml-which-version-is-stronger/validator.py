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
all_v = all_n = 0
for _ in range(t):
    V, n, K, gate = ints(4, 0, 50000)
    need(2 <= V <= 2000 and 1 <= K <= 60 and gate <= 400, "V, K or gate out of range")
    all_v += V
    all_n += n
    sizes = ints(V - 1, 0, n)
    need(sum(sizes) == n, "the round sizes add up to n")
    for v in range(1, V):
        for _ in range(sizes[v - 1]):
            a, b, r = ints(3, 0, v if v > 2 else 2)
            need(a <= v and b <= v and a != b and r <= 2, "a game of two versions that have joined")
need(all_v <= 4000 and all_n <= 50000, "the sums of V and n are in range")

need(AT == len(DATA), "extra lines at the end")
