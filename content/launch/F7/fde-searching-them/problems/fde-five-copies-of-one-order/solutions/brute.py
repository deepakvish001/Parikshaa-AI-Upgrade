import json


def words(text):
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def answer(case):
    hits, k = case["hits"], case["k"]
    n = len(hits)
    bags = [sorted(set(words(h["text"]))) for h in hits]
    copy = [[False] * n for _ in range(n)]
    for i in range(n):
        for j in range(i):
            common = 0
            for w in bags[i]:
                common += w in bags[j]
            together = len(bags[i]) + len(bags[j]) - common
            copy[i][j] = copy[j][i] = common * 100 >= case["same"] * together
    state, events = ["new"] * n, []
    for turn in range(2 * n):
        shown = [i for what, i, _ in events if what == "show"]
        if len(shown) == k:
            break
        i = turn % n
        if state[i] != "new":
            continue
        near = [j for j in shown if copy[i][j]]
        mates = [j for j in shown if hits[j]["scheme"] == hits[i]["scheme"]]
        if near:
            state[i] = "copy"
            events.append(("copy", i, near[0]))
        elif turn >= n or len(mates) < case["per"]:
            state[i] = "shown"
            events.append(("show", i, None))
    return [{"id": hits[i]["id"], "also": [hits[c]["id"] for w, c, of in events if w == "copy" and of == i]} for what, i, _ in events if what == "show"]


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
