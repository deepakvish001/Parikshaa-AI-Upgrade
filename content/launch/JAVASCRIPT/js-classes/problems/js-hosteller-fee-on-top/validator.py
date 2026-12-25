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


n, q = ints(2, 1)
need(n <= 1000 and q <= 3000, "n or q is too large")
name = lambda w: w.isalpha() and w.islower() and len(w) <= 10
hostel = set()
for i in range(1, n + 1):
    w = line().split()
    need(len(w) >= 3 and w[0] in ("day", "hostel") and len(w) == (3 if w[0] == "day" else 4), "bad student")
    need(name(w[1]) and 0 <= int(w[2]) <= 100000, "bad name or tuition")
    if w[0] == "hostel":
        need(1 <= int(w[3]) <= 999, "bad room")
        hostel.add(i)
for _ in range(q):
    w = line().split()
    need(len(w) >= 2 and w[0] in ("eat", "pay", "levy", "show"), "bad command")
    need(len(w) == (3 if w[0] in ("eat", "pay") else 2), "bad length")
    if w[0] == "levy":
        need(0 <= int(w[1]) <= 100000, "bad levy")
        continue
    i = int(w[1])
    need(1 <= i <= n, "bad student number")
    if w[0] == "eat":
        need(i in hostel and 1 <= int(w[2]) <= 100, "bad eat")
    if w[0] == "pay":
        need(0 <= int(w[2]) <= 100000, "bad pay")

need(AT == len(DATA), "extra lines at the end")
