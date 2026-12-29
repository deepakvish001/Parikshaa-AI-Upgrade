import json
from functools import cmp_to_key


def words(text):
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def answer(case):
    rest, things = " ".join(words(case["question"])) + " ", []
    while rest.strip():
        best = None
        for g in case["groups"]:
            for p in g:
                if rest.startswith(p + " ") and (best is None or len(p.split()) > len(best[0].split())):
                    best = (p, g)
        if best:
            cut, thing = best
        else:
            cut = rest.split(" ")[0]
            thing = [] if cut in case["skip"] else [cut]
        rest = rest[len(cut) + 1:]
        if thing and thing not in things:
            things.append(thing)
    rows = []
    for c in case["circulars"]:
        text = " " + " ".join(words(c["text"])) + " "
        score = sum(any(" " + p + " " in text for p in thing) for thing in things)
        if score:
            rows.append((c["id"], score, c["date"]))

    def before(a, b):
        if a[1] != b[1]:
            return b[1] - a[1]
        if a[2] != b[2]:
            return -1 if a[2] > b[2] else 1
        return -1 if a[0] < b[0] else 1

    rows.sort(key=cmp_to_key(before))
    return [[r[0], r[1]] for r in rows[:case["k"]]]


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input()))))
