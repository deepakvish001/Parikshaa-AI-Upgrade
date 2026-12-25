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


(m,) = ints(1, 0, 50)
seen = set()
for _ in range(m):
    row = line()
    need(" " in row, "a name and words are needed")
    name, words = row.split(" ", 1)
    need(name.isascii() and name.isalpha() and name.islower() and name not in seen, "bad or repeated name")
    need(1 <= len(words) <= 200, "words length")
    seen.add(name)
(t,) = ints(1, 1, 200)
for _ in range(t):
    need(1 <= len(line()) <= 200, "template length")

need(AT == len(DATA), "extra lines at the end")
