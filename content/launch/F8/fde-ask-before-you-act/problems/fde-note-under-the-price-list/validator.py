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


import json
HIDE = "\u200b\u200c\u200d\ufeff\u00ad"
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"job", "own", "papers", "call"}, "job, own, papers and call")
    need(len(c["papers"]) <= 6 and len(c["own"]) <= 20 and len(c["job"]["careful"]) <= 6, "too many papers, values or names")
    need(len(set(c["job"]["careful"])) == len(c["job"]["careful"]), "a careful name is there once")
    need(all(len(p["text"].split("\n")) <= 30 for p in c["papers"]), "at most 30 lines")
    for f in c["job"]["careful"]:
        v = c["call"]["args"].get(f)
        if v is not None:
            need(isinstance(v, str) and 1 <= len(v) <= 60, "a careful text of 1 to 60 characters")
            bare = "".join(x for x in v if x not in HIDE + " -")
            need(bare != "" and bare.isascii() and bare[0].isalnum() and bare[-1].isalnum(), "it begins and ends with a letter or digit")

need(AT == len(DATA), "extra lines at the end")
