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


n, m = ints(2, 1)
need(n <= 1500 and m <= 1500, "too many nodes")
for total in (n, m):
    keys = []
    for i in range(total):
        w = line().split()
        need(len(w) == 4, "a node has four words")
        d = int(w[0])
        need(d == 0 if i == 0 else 1 <= d <= min(10, len(keys)), "bad depth")
        need(w[1].isalnum() and w[3].isalnum() and (w[2] == "-" or w[2].isalnum()), "bad word")
        need(max(len(w[1]), len(w[2]), len(w[3])) <= 8, "long word")
        del keys[d + 1:]
        if d and w[2] != "-":
            need(w[2] not in keys[d - 1], "a key twice")
            keys[d - 1].add(w[2])
        if len(keys) == d:
            keys.append(set())
        else:
            keys[d] = set()

need(AT == len(DATA), "extra lines at the end")
