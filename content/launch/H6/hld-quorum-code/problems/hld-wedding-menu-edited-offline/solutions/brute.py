q = int(input())
p = int(input())
maker, dish_of, knows = [], [], []  # by the edit's number
phones = [set() for _ in range(p)]  # the numbers of the edits each phone shows
messages = {}


def show(i):
    if not phones[i]:
        return f"{i} nothing"
    rows = []
    for e in phones[i]:
        makers = [maker[x] for x in knows[e]]
        rows.append(([makers.count(k) for k in range(p)], dish_of[e]))
    rows.sort()
    return f"{i} " + " | ".join(dish + " " + ",".join(map(str, counts)) for counts, dish in rows)


for _ in range(q - 1):
    kind, i, word = input().split()
    i = int(i)
    if kind == "send":
        messages[word] = set(phones[i])
        continue
    if kind == "edit":
        e = len(maker)
        known = {e}
        for x in phones[i]:
            known |= knows[x]
        maker.append(i)
        dish_of.append(word)
        knows.append(known)
        phones[i] = {e}
    else:
        both = phones[i] | messages[word]
        covered = set()
        for x in both:
            covered |= knows[x] - {x}
        phones[i] = both - covered
    print(show(i))
