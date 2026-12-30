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


q = ints(1, 2, 2000)[0]
varies, last = {}, 0
for _ in range(q):
    w = line().split(" ")
    if w[0] == "put":
        need(len(w) == 7 and w[1].startswith("/") and w[2].isalnum(), "put, a path, a text, two numbers, a rule, vary")
        need(all(x.isdigit() and int(x) <= 1000 for x in w[3:5]), "max_age or swr out of range")
        need(w[5] in ("keep", "no-store"), "keep or no-store")
        need(varies.setdefault(w[1], w[6]) == w[6], "a path changes its vary")
        need(w[6] == "-" or all(x.isalpha() for x in w[6].split(",")), "vary is - or names")
        continue
    need(w[0] in ("get", "land", "lost") and len(w) >= 2 and w[1].isdigit(), "an unknown word, or no time")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "get":
        need(len(w) >= 3 and w[2] in varies, "a get before the first put of its path")
        heads = [x.split("=") for x in w[3:]]
        need(all(len(h) == 2 and h[0].isalpha() and h[1].isalnum() for h in heads), "headers are name=value")
        need(len({h[0] for h in heads}) == len(heads), "a header twice")
    else:
        need(len(w) == 2, "land or lost and a time")

need(AT == len(DATA), "extra lines at the end")
