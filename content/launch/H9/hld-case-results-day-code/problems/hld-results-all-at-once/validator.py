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
sites, opening = ints(2, 1, 10**6)
need(sites <= 20, "too many sites")
starts, promises, last_time, asks = [], [], 0, 0
for _ in range(q - 1):
    w = line().split(" ")
    size = {"write": 4, "bring": 3, "promise": 4, "ask": 4}.get(w[0])
    need(size == len(w), "write, bring, promise or ask with its words")
    need(all(x.isdigit() for i, x in enumerate(w) if i and not (w[0] == "write" and i == 2)), "whole numbers")
    if w[0] == "write":
        need(1 <= int(w[1]) <= 10**6 and opening <= int(w[3]) <= 10**6, "roll or start out of range")
        t = w[2]
        need(1 <= len(t) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in t), "a text of small letters and digits")
        need(t not in ("wait", "origin", "unknown"), "a text that is a fixed answer")
        starts.append(int(w[3]))
    elif w[0] == "bring":
        need(1 <= int(w[1]) <= sites and 1 <= int(w[2]) <= len(starts), "no such site or message")
    elif w[0] == "promise":
        need(1 <= int(w[1]) <= sites and 1 <= int(w[2]) <= len(starts), "no such site or message")
        need(1 <= int(w[3]) <= 10**6, "until out of range")
        promises.append((int(w[2]), int(w[3])))
    else:
        need(last_time <= int(w[1]) <= 10**6, "the time goes back or is too large")
        need(1 <= int(w[2]) <= sites and 1 <= int(w[3]) <= 10**6, "no such site or roll")
        last_time, asks = int(w[1]), asks + 1
need(asks > 0, "no ask")
least = [10**9] * (len(starts) + 1)
for i in range(len(starts) - 1, -1, -1):
    least[i] = min(least[i + 1], starts[i])
need(all(least[last] >= until for last, until in promises), "a promise that is not true")

need(AT == len(DATA), "extra lines at the end")
