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


n, q = ints(2, 1, 2000)
need(n <= 200, "n")
for _ in range(n):
    w = line().split()
    need(len(w) == {"p": 2, "s": 3, "f": 4}.get(w[0]), "plate")
    need(w[1].isalpha() and w[1].islower() and len(w[1]) <= 10, "name")
    need(all(0 <= int(v) <= 1000 for v in w[2:]), "value")
shown = 0
for _ in range(q):
    w = line().split()
    if w[0] == "base":
        need(len(w) == 2 and 0 <= int(w[1]) <= 1000, "base")
    elif w[0] == "specials":
        need(len(w) == 1, "specials")
        shown += 1
    else:
        need(w[0] in ("serve", "show") and len(w) == 2 and 1 <= int(w[1]) <= n, "query")
        shown += 1
need(shown >= 1, "output")

need(AT == len(DATA), "extra lines at the end")
