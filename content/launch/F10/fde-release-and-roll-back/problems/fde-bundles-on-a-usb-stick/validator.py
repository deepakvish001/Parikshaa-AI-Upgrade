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


import hashlib
import json
def num(v):
    p = v.split(".")
    need(len(p) == 3 and all(x.isdigit() and 0 <= int(x) <= 99 and str(int(x)) == x for x in p), "a version has three numbers from 0 to 99")
    return tuple(map(int, p))
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"runs", "bundles"}, "runs and bundles")
    num(c["runs"])
    need(len(c["bundles"]) <= 12 and len({b["name"] for b in c["bundles"]}) == len(c["bundles"]), "at most 12 bundles, names differ")
    for b in c["bundles"]:
        need(set(b) == {"name", "manifest", "phone", "files"} and len(b["files"]) <= 6 and len(b["phone"]) == 12, "a bundle")
        need(all(type(x) is str for x in b["files"].values()), "contents are texts")
        if hashlib.sha256(b["manifest"].encode()).hexdigest()[:12] == b["phone"]:
            m = json.loads(b["manifest"])
            need(set(m) == {"from", "to", "files"} and num(m["from"]) < num(m["to"]) and len(m["files"]) <= 6, "a manifest")
            need(len({f["path"] for f in m["files"]}) == len(m["files"]) and all(set(f) == {"path", "bytes", "sha256"} for f in m["files"]), "files of a manifest")

need(AT == len(DATA), "extra lines at the end")
