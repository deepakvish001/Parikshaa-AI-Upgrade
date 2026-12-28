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
work = 0
for _ in range(t):
    n, v, q = ints(3, 1, 100000)
    need(n <= 5000 and v <= 5000, "at most 5000 recipes and 5000 words")
    work += n * q
    for _ in range(n):
        row = [int(x) for x in line().split()]
        need(len(row) >= 1 and row[0] == len(row) - 1, "a recipe is its length and its words")
        need(all(0 <= w < v for w in row[1:]), "a word number is from 0 to n_words - 1")
        total += len(row) - 1
    for _ in range(q):
        row = [int(x) for x in line().split()]
        need(len(row) >= 3 and row[1] == len(row) - 2 and row[1] <= 10, "a question is ban, a count from 1 to 10, the words")
        need(-1 <= row[0] < v and all(0 <= w < v for w in row[2:]), "a word number is from 0 to n_words - 1")
need(total <= 100000, "all recipes hold at most 100000 words")
need(work <= 100000, "the sum of n times q is at most 100000")

need(AT == len(DATA), "extra lines at the end")
