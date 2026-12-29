import json


def answer(case):
    limit, size, busy = case["limit"], case["size"], set(case["busy"])
    texts = [h["text"].split() for h in case["hits"]]
    sizes = [(len(ws) + limit - 1) // limit for ws in texts]
    pieces = sum(sizes)
    batches = (pieces + size - 1) // size
    used = good = 0
    while good < batches and used < case["calls"]:
        used += 1
        good += used not in busy
    rated = min(pieces, good * size)
    judged, rest, start = [], [], 0
    for n, ws in enumerate(texts):
        if start + sizes[n] <= rated:
            best = 0
            for a in range(0, len(ws), limit):
                best = max(best, sum(case["worth"].get(w, 0) for w in set(ws[a:a + limit])))
            if best:
                judged.append((n, best))
        else:
            rest.append(n)
        start += sizes[n]
    order = []
    while judged:
        top = max(s for _, s in judged)
        order += [n for n, s in judged if s == top]
        judged = [j for j in judged if j[1] != top]
    return {"ids": [case["hits"][n]["id"] for n in order + rest][:case["k"]], "calls": used}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
