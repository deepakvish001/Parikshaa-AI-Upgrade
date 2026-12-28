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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    m, n, r = ints(3, 1, 6000)
    need(r <= 12, "at most 12 sizes")
    total += m + n
    parts = [line().split() for _ in range(4)]
    need([len(p) for p in parts] == [m, n, r, n], "the right number of words")
    need(all(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w) for p in parts for w in p), "words of 1 to 10 small letters")
    need(len(set(parts[0])) <= 20, "at most 20 different old modes")
    need(len(set(parts[2])) == r, "each size once")
need(total <= 12000, "the sum of m + n is at most 12000")

need(AT == len(DATA), "extra lines at the end")
