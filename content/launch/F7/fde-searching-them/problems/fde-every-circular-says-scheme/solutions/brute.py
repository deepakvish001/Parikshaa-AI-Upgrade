import json


def words(text):
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def holds(c, w):
    return any(x == w for x in words(c["subject"]) + words(c["text"]))


def answer(case):
    cs, seen, total = case["circulars"], [], {}
    for w in words(case["question"]):
        if w in seen:
            continue
        seen.append(w)
        holders = [c for c in cs if holds(c, w)]
        for c in holders:
            got = 0
            for x in words(c["text"]):
                if x == w and got < 3:
                    got += 1
            for x in words(c["subject"]):
                if x == w:
                    got += 2
                    break
            total[c["id"]] = total.get(c["id"], 0) + got * (len(cs) // len(holders))
    out = []
    while total and len(out) < case["k"]:
        top = max(total.values())
        first = min(i for i in total if total[i] == top)
        out.append(first)
        del total[first]
    return out


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input()))))
