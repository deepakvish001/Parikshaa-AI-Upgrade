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


n, q = ints(2, 1, 10**5)
need(q <= 5 * 10**4, "q is too large")
s = line()
need(len(s) == n and all("a" <= x <= "z" for x in s), "s is not n lowercase letters")
P = line()
need(len(P) == 26 and all("a" <= x <= "z" for x in P), "P is not 26 lowercase letters")
for i, x in enumerate(P):
    need(P[ord(x) - 97] == chr(97 + i), "P does not pair both ways")
for _ in range(q):
    l, r = ints(2, 1, n)
    need(l <= r, "l is larger than r")

need(AT == len(DATA), "extra lines at the end")
