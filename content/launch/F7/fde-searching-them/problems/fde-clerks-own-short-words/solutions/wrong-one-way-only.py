import json


def words(text):
    """The words of a text in small letters, without the marks around them."""
    return [w for w in (x.strip(".,;:?!()'\"") for x in text.lower().split()) if w]


def search(circulars, groups, skip, question, k):
    group_of = {tuple(p.split()): g for g, phrases in enumerate(groups) for p in phrases}
    longest = 4

    ask, things, i = words(question), set(), 0
    while i < len(ask):
        for size in range(longest, 0, -1):
            part = tuple(ask[i:i + size])
            if len(part) == size and part in group_of:
                things.add(group_of[part])
                i += size
                break
        else:
            if ask[i] not in skip:
                things.add(ask[i])
            i += 1

    found = []
    for c in circulars:
        ws = words(c["text"])
        holds = set(ws)
        for size in range(1, longest + 1):
            for j in range(len(ws) - size + 1):
                g = group_of.get(tuple(ws[j:j + size]))
                if g is not None and " ".join(ws[j:j + size]) in groups[g][:1] + [p for p in groups[g] if " " + p + " " in " " + " ".join(ask) + " "]:
                    holds.add(g)
        score = len(things & holds)
        if score:
            found.append((c["id"], score, c["date"]))
    found.sort(key=lambda f: f[0])
    found.sort(key=lambda f: (f[1], f[2]), reverse=True)
    return [[f[0], f[1]] for f in found[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = search(case["circulars"], case["groups"], case["skip"], case["question"], case["k"])
        print(json.dumps(got))


main()
