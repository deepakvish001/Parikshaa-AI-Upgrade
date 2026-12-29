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
    need(set(c) == {"question", "passages", "floor", "need", "tries", "model"}, "the six fields")
    need(1 <= c["need"] <= c["tries"] <= 8 and 0 <= c["floor"] <= 100, "need, tries or floor")
    ps = c["passages"]
    need(len(ps) <= 20 and len({p["id"] for p in ps}) == len(ps), "up to 20 passages with different ids")
    need(all(set(p) == {"id", "score", "text"} and 0 <= p["score"] <= 100 for p in ps), "a passage's fields")
    need(all(a["score"] >= b["score"] for a, b in zip(ps, ps[1:])), "best passage first")
    need(1 <= len(c["model"]) <= 9 and all(m is None or set(m) == {"answer", "source", "quote"} for m in c["model"]), "the model's answers")

need(AT == len(DATA), "extra lines at the end")
