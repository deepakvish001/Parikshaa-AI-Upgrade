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


n, q = ints(2, 0)
need(1 <= n <= 500 and q <= 200, "n or q is out of range")
total = 0
for i in range(n):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("O", "C", "A", "M", "S"), "bad type")
    k = int(w[1])
    total += k
    step = 1 if w[0] in "AS" else 2
    need(len(w) == 2 + step * k, "wrong number of entries")
    for j, x in enumerate(w[2:]):
        if w[0] in "OC" and j % 2 == 0:
            need(x.isalpha() and x.islower() and x != "new", "bad key")
        elif x.startswith("@"):
            need(0 <= int(x[1:]) < n, "bad reference")
        else:
            need(0 <= int(x) <= 1000, "bad number")
    if w[0] != "A":
        firsts = w[2::step]
        need(len(set(firsts)) == len(firsts), "a key or member twice")
need(total <= 3000, "too many entries")
for _ in range(q):
    i, x = ints(2, 0)
    need(i < n and x <= 1000, "bad change")

need(AT == len(DATA), "extra lines at the end")
