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


q = ints(1, 3, 300)[0]
ints(1, 1, 50)
servers, asks = set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "server":
        need(5 <= len(w) <= 10 and w[1].isalpha() and w[1] not in servers, "a new server with 1 to 6 steps")
        need(w[2].isdigit() and int(w[2]) <= 10**6 and w[3].isdigit() and int(w[3]) <= 100, "clock or lag out of range")
        for s in w[4:]:
            need(s in servers or (s.isdigit() and 1 <= int(s) <= 500), "a step is work or an earlier server")
        servers.add(w[1])
    else:
        need(w[0] == "ask" and len(w) == 3 and w[1].isdigit() and 1 <= int(w[1]) <= 2000 and w[2] in servers, "ask, a time and a known server")
        asks += 1
need(asks >= 1 and len(servers) <= 12, "at least one ask and at most 12 servers")

need(AT == len(DATA), "extra lines at the end")
