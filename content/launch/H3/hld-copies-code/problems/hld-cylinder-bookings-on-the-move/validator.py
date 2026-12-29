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


q = ints(1, 1, 3000)[0]
count, begin, final, pages = 0, None, None, 0
live, cursor, ended, landed, sent = set(), 0, False, set(), set()
for _ in range(q):
    w = line().split(" ")
    need(w[0] in ("put", "del", "start", "read", "land", "send", "switch", "show"), "no such command")
    need(len(w) == {"put": 3, "start": 1, "switch": 1, "show": 1}.get(w[0], 2), "wrong number of words")
    need(all(x.isdigit() and 1 <= int(x) <= 10**6 for x in w[1:]), "a number out of range")
    a = int(w[1]) if len(w) > 1 else 0
    if w[0] == "put":
        need(int(w[2]) <= 99, "value too large")
        count += 1
        live.add(a)
    elif w[0] == "del":
        count += 1
        live.discard(a)
    elif w[0] == "start":
        need(begin is None, "start comes once")
        begin = count
    elif w[0] != "show":
        need(begin is not None, "before the start")
        if w[0] == "read":
            need(final is None and a <= 1000, "a read after the switch, or n too large")
            keys = sorted(k for k in live if k > cursor)[:a]
            pages += 1
            ended = ended or len(keys) < a
            cursor = keys[-1] if keys else cursor
        elif w[0] == "land":
            need(a <= pages, "no such page")
            landed.add(a)
        elif w[0] == "send":
            need(begin < a <= (count if final is None else final), "no such message")
            sent.add(a)
        else:
            need(final is None, "a switch after the switch")
            if ended and len(landed) == pages and all(n in sent for n in range(begin + 1, count + 1)):
                final = count

need(AT == len(DATA), "extra lines at the end")
