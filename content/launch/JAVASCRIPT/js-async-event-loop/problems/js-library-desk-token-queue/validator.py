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


m, s = line().split()
m, s = int(m), int(s)
need(1 <= m <= 1000, "m")
need(1 <= s <= 2000, "s")
seen = set()
def one(j):
    need(1 <= j <= m and j not in seen, "task added twice or unknown")
    seen.add(j)
for i in range(1, m + 1):
    t = line().split()
    need(t[0] in ("0", "1"), "flag")
    steps = t[1:]
    if steps == ["-"]:
        steps = []
    need(len(steps) <= 8, "steps")
    for k, x in enumerate(steps):
        if x[0] == "a":
            need(int(x[1:]) > i, "child")
            one(int(x[1:]))
        else:
            need(x in ("m", "t", "w", "f"), "step")
            need(x != "f" or k == len(steps) - 1, "f last")
for _ in range(s):
    word, x = line().split()
    need(word in ("log", "micro", "timer", "add", "later"), "word")
    if word in ("add", "later"):
        one(int(x))
    else:
        need(x.isalnum() and x == x.lower(), "x")

need(AT == len(DATA), "extra lines at the end")
