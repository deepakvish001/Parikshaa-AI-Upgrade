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


n, size = ints(2, 1, 1000)
need(size <= 6, "L must be at most 6")
words = []
for _ in range(n):
    w = line()
    need(len(w) == size and all("a" <= c <= "z" for c in w), "bad word")
    words.append(w)
need(len(set(words)) == n, "words must be different")
heads = {}
for w in words:
    for k in range(size):
        heads.setdefault(w[:k], []).append(w)
total = [0]
rows = []


def go(k):
    if total[0] > 3000:
        return
    if k == size:
        total[0] += 1
        return
    for w in heads.get("".join(r[k] for r in rows), []):
        rows.append(w)
        go(k + 1)
        rows.pop()


go(0)
need(total[0] <= 3000, "more than 3000 letter squares")

need(AT == len(DATA), "extra lines at the end")
