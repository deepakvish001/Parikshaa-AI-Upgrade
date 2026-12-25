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


q, = ints(1, 1)
need(q <= 40000, "q is too large")
total, boths = 0, 0
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("add", "remove", "find", "prefix", "both"), "bad command")
    if p[0] == "add":
        k = int(p[2])
        total += k
        need(1 <= k <= 10 and len(p) == 3 + k, "bad add")
        need(all(w.isalpha() and w.islower() and len(w) <= 8 for w in p[3:]), "bad word")
    else:
        need(len(p) == (3 if p[0] == "both" else 2), "bad length")
        boths += p[0] == "both"
    if p[0] in ("add", "remove"):
        need(1 <= int(p[1]) <= 100000, "id out of range")
    else:
        need(all(w.isalpha() and w.islower() and len(w) <= 8 for w in p[1:]), "bad word")
need(total <= 60000 and boths <= 200, "too many words or both")

need(AT == len(DATA), "extra lines at the end")
