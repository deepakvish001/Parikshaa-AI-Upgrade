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


n, m = ints(2, 1, 10**5)
need(m <= 10**4, "m is too large")
if n > 1:
    up = ints(n - 1, 1)
    for i, u in enumerate(up):
        need(u < i + 2, f"the parent of hut {i + 2} must be smaller than {i + 2}")
    trail = line()
    need(len(trail) == n - 1 and trail.isalpha() and trail.islower(), "the trail string is wrong")
total = 0
for _ in range(m):
    word = line()
    need(1 <= len(word) <= 20 and word.isalpha() and word.islower() and word.isascii(), "a word is wrong")
    total += len(word)
need(total <= 10**5, "the words are too long together")

need(AT == len(DATA), "extra lines at the end")
