import json
import re

SOUNDS = "ksh>x ph>f ee>i oo>u w>v z>j y>i au>o ou>o ov>o".split()


def keys(name):
    found = []
    for word in re.findall("[a-z]+", name.lower()):
        if word in ("shri", "smt", "km", "dr"):
            continue
        for pair in SOUNDS:
            old, new = pair.split(">")
            word = re.sub(old, new, word)
        word = re.sub("(?<!^)h", "", word)
        found.append(re.sub(r"(.)\1+", r"\1", word))
    return found


def variants(k):
    out = {k[:i] + k[i + 1:] for i in range(len(k))}
    return out | {k[:i] + k[i + 1] + k[i] + k[i + 2:] for i in range(len(k) - 1)}


def near(p, q):
    if p == q:
        return True
    if min(len(p), len(q)) < 5 or p[0] + p[-1] != q[0] + q[-1]:
        return False
    return p in variants(q) or q in variants(p)


for _ in range(int(input())):
    case = json.loads(input())
    mine, hits = keys(case["name"]), []
    for at, other in enumerate(case["shop"], 1):
        theirs = keys(other)
        if mine and len(mine) == len(theirs) and sum(near(p, q) for p, q in zip(mine, theirs)) == len(mine):
            hits.append(at)
    print(json.dumps({"alike": hits}))
