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


n, k, m = ints(3, 1, 10**5)
need(k <= 10 and m <= 10**4, "k or m too big")
abc = set("abcdefghij"[:k])
tag = line()
need(len(tag) == n and set(tag) <= abc, "bad tag")
total = 0
for _ in range(m):
    w = line()
    need(w != "" and set(w) <= abc, "bad word")
    total += len(w)
need(total <= 30000, "words too long in total")

need(AT == len(DATA), "extra lines at the end")
