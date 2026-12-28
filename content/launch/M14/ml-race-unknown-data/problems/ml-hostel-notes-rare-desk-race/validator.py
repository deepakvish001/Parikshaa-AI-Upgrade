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


t = ints(1, 1, 10)[0]
for _ in range(t):
    seed, kind, n, k, m = ints(5, 0, 10 ** 9)
    need(kind <= 3 and 8 <= n <= 3000 and 2 <= k <= 6 and 6 <= m <= 1000, "the sizes of the ticket")
    desks = [0] * k
    for i in range(n + m):
        row = line().split(" ")
        if i < n:
            need(row[0].isdigit() and int(row[0]) < k, "a desk from 0 to k - 1")
            desks[int(row.pop(0))] += 1
        need(6 <= len(row) <= 14, "the count of words in a note")
        need(all(w.isalpha() and w.islower() and w.isascii() and len(w) in (4, 6) for w in row), "words of 4 or 6 small letters")
    need(min(desks) >= 4, "at least 4 old notes for every desk")

need(AT == len(DATA), "extra lines at the end")
