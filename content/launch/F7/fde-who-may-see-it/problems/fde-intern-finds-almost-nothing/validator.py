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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"person", "words", "k", "files"}, "person, words, k and files")
    need(set(c["person"]) == {"name", "groups"} and not c["person"]["name"].startswith("@"), "a name and groups")
    need(all(g.startswith("@") for g in c["person"]["groups"]), "a group begins with @")
    need(1 <= len(c["words"]) <= 6 and 1 <= c["k"] <= 20, "words or k out of range")
    need(len(c["files"]) <= 60 and len({f["id"] for f in c["files"]}) == len(c["files"]), "at most 60 files, each id once")
    for f in c["files"]:
        need(set(f) - {"readers"} == {"id", "text"}, "id, text and perhaps readers")
        need(f["text"] == " ".join(f["text"].split()) and f["text"] == f["text"].lower(), "a clean text")

need(AT == len(DATA), "extra lines at the end")
