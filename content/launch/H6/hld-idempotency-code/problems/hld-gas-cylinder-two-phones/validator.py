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


q = ints(1, 2, 2001)[0]
servers, lease = ints(2, 1, 1000)
need(2 <= servers <= 9, "2 to 9 servers")
last = 0
def server(x):
    need(x.isdigit() and 1 <= int(x) <= servers, "no such server")
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == {"begin": 4, "race": 5, "finish": 5, "late": 6}.get(w[0], 0), "an unknown line")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6 and w[2].isalnum(), "a bad time or key")
    last = int(w[1])
    if w[0] in ("begin", "race"):
        for x in w[3:]:
            server(x)
        need(w[0] == "begin" or w[3] != w[4], "a race of one server")
    else:
        need(w[3].isdigit() and 1 <= int(w[3]) <= 2001 and w[4].isalnum(), "a bad run or answer")
        if w[0] == "late":
            server(w[5])

need(AT == len(DATA), "extra lines at the end")
