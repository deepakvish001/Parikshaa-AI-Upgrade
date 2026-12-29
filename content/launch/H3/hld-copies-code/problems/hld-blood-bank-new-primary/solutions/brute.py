q = int(input())
names = input().split()
parent, term_of = {None: None}, {None: 0}
tip = {name: None for name in names}
down = set()
head, old, term = names[0], None, 1


def path(item):
    out = []
    while item is not None:
        out.append(item)
        item = parent[item]
    return out[::-1]


def show(items):
    return " ".join(items) or "-"


def promote():
    global head, term
    best = None
    for name in names:
        if name not in down:
            rank = (term_of[tip[name]], len(path(tip[name])))
            if best is None or rank > best[0]:
                best = (rank, name)
    if best is None:
        head = None
        return ", primary none, lost -"
    head = best[1]
    term += 1
    has = set(path(tip[head]))
    return f", primary {head}, lost {show([x for x in path(old) if x not in has])}"


for _ in range(q - 1):
    w = input().split()
    if w[0] == "write":
        if head is None:
            print("refused")
        else:
            parent[w[1]], term_of[w[1]] = tip[head], term
            tip[head] = w[1]
            print("taken")
    elif w[0] == "copy":
        if head is None or w[1] == head or w[1] in down:
            print("skipped")
            continue
        mine, full = path(tip[w[1]]), path(tip[head])
        print(w[1], "drops", show([x for x in mine if x not in set(full)]))
        rest = [x for x in full if x not in set(mine)]
        keep = [x for x in full if x in set(mine)]
        tip[w[1]] = ([None] + keep + rest[:int(w[2])])[-1]
    elif w[0] == "crash":
        down.add(w[1])
        text = w[1] + " down"
        if w[1] == head:
            old = tip[head]
            text += promote()
        print(text)
    elif w[0] == "back":
        down.remove(w[1])
        print(w[1] + " up" + (promote() if head is None else ""))
    else:
        print("log", show(path(tip[head]) if head else []))
