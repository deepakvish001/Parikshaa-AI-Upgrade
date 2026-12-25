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


m, K = map(int, line().split())
need(1 <= m <= 100000 and 1 <= K <= 10**15, "bad m or K")
seen = set()
used = 0
for _ in range(m):
    w, v = line().split()
    need(w.isalpha() and w.islower() and w not in seen and 1 <= int(v) <= 10**6, "bad word line")
    seen.add(w)
    used += len(w)
need(used <= 100000, "words too long in total")
tape = line().strip()
need(1 <= len(tape) <= 100000 and tape.isalpha() and tape.islower(), "bad tape")

need(AT == len(DATA), "extra lines at the end")
