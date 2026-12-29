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
q, workers = ints(2, 1, 100)
need(workers <= 8, "workers")
job = re.compile("[wx]?(0|[1-9][0-9]{0,3})")
for _ in range(q):
    kind, *words = line().split(" ")
    need(kind in ("run", "both", "close"), "a command")
    need(len(words) <= 61, "too many jobs")
    if kind == "close":
        need(not words, "close stands alone")
    elif kind == "both":
        need(workers >= 2 and words.count("/") == 1 and words[0] != "/" and words[-1] != "/", "two lists")
        need(all(w == "/" or (job.fullmatch(w) and w[0] != "w") for w in words), "a job")
    else:
        row = 0
        for w in words:
            need(job.fullmatch(w) is not None, "a job")
            row = row + 1 if w[0] == "w" else 0
            need(row < workers, "too many waiting jobs in a row")
        need(row == 0 and len(words) <= 60, "the last job waits")

need(AT == len(DATA), "extra lines at the end")
