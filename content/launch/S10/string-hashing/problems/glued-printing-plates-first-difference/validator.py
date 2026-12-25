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


m, q = ints(2, 1, 1000)
need(m <= 100, "too many plates")
size = [0]
total = 0
for v in range(1, m + 1):
    part = line().split()
    if len(part) == 2 and part[0] == "C":
        w = part[1]
        need(w.isalpha() and w.islower() and w.isascii() and len(w) <= 4096, "bad word")
        total += len(w)
        size.append(len(w))
    else:
        need(len(part) == 3 and part[0] == "G", "bad plate")
        a, b = int(part[1]), int(part[2])
        need(1 <= a < v and 1 <= b < v, "a glued plate uses earlier plates")
        size.append(size[a] + size[b])
    need(size[v] <= 10**18, "text too long")
need(total <= 20000, "too many letters in the words")
for _ in range(q):
    ints(2, 1, m)

need(AT == len(DATA), "extra lines at the end")
