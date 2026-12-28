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
    seed, kind, m, n, words = ints(5, 0, 1000000)
    need(kind <= 3 and 4 <= m <= 200 and 6 <= n <= 1000 and 12 <= words <= 300, "sizes out of range")
    for _ in range(m + n):
        row = line().split()
        need(4 <= len(row) <= 24, "a note has 4 to 24 words")
        need(all(w.isalpha() and w.islower() and len(w) <= 6 for w in row), "words in small letters")

need(AT == len(DATA), "extra lines at the end")
