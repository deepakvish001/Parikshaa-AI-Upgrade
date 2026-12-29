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


import re
q = ints(1, 1, 2000)[0]
size = {"pipe": 2, "over": 2, "guard": 2, "rename": 3, "memory": 1, "retry": 1, "use": 2, "ask": 2, "send": 1, "path": 0}
pipes, filters, ready, asked = {}, set(), False, 0
for _ in range(q):
    word, *a = line().split(" ")
    need(word in size and len(a) == size[word], "a command and its words")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", x) for x in a), "words of small letters, digits, _ and -")
    if word in ("pipe", "over"):
        need(a[0] not in pipes, "a new pipeline")
        need(a[1] in pipes if word == "over" else a[1] in ("0", "2", "3", "4", "5", "6", "7", "8", "9"), "its end")
        pipes[a[0]] = 0
    elif word in ("guard", "rename", "memory", "retry"):
        need(a[0] not in filters, "a new filter")
        filters.add(a[0])
    elif word in ("use", "send"):
        need(a[0] in pipes, "a known pipeline")
    if word == "use":
        need(a[1] in filters, "a known filter")
        pipes[a[0]] += 1
        need(pipes[a[0]] <= 10, "at most 10 filters in a pipeline")
    ready = ready or word == "ask"
    if word in ("send", "path"):
        need(ready, "a request first")
        asked += 1
need(len(pipes) <= 10 and len(filters) <= 40, "too many pipelines or filters")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
