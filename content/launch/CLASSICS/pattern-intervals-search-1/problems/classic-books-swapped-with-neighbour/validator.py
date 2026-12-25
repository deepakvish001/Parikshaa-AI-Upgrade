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


n, q = ints(2, 1, 5 * 10**4)
shelf = ints(n, 1, 10**6)
ints(q, 1, 10**6)
need(len(set(shelf)) == n, "the codes must be different")
order = sorted(shelf)
for i in range(n):
    where = i
    need(any(0 <= j < n and shelf[j] == order[where] for j in (where - 1, where, where + 1)), "a book is more than one place away")
    if shelf[i] != order[i]:
        need((i + 1 < n and shelf[i] == order[i + 1] and shelf[i + 1] == order[i]) or (i > 0 and shelf[i] == order[i - 1] and shelf[i - 1] == order[i]), "books must be exchanged only in neighbouring pairs")

need(AT == len(DATA), "extra lines at the end")
