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


P = 998244353
k = ints(1, 1, 1000)[0]
g = ints(6 * k, 0, P - 1)


def fits(s):
    # shortest rule of the first half, then at most one reading that does not fit
    c, b, at, d = [], [], 0, 1
    for n in range(3 * k):
        t = (sum(map(int.__mul__, c, reversed(s[n - len(c) : n]))) - s[n]) % P
        if not t:
            continue
        if not c:
            c, at, d = [0] * (n + 1), n, t
        else:
            f = t * pow(d, P - 2, P) % P
            x = [0] * (n - at - 1) + [f] + [-f * y % P for y in b]
            x += [0] * (len(c) - len(x))
            old = c
            c = [(y + (old[j] if j < len(old) else 0)) % P for j, y in enumerate(x)]
            if len(c) > len(old):
                b, at, d = old, n, t
        if len(c) > k:
            return False
    if c and c[-1] == 0:
        return False
    s, bad = s[:], 0
    for n in range(3 * k, 6 * k):
        t = sum(map(int.__mul__, c, reversed(s[n - len(c) : n]))) % P
        if t != s[n]:
            s[n] = t
            bad += 1
            if bad > 1:
                return False
    return True


need(fits(g) or fits(g[::-1]), "no single correction makes the readings follow a rule")

need(AT == len(DATA), "extra lines at the end")
