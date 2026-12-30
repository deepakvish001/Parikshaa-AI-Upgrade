q = int(input())
base, grow = map(int, input().split())
store = []  # (level, room, minus the number of the flush, name)


def of(level):
    return [e for e in store if e[0] == level]


def pour(source, target):
    """Everything of level source goes into level target."""
    global store
    both = sorted((e[1], e[2], e[3]) for e in store if e[0] in (source, target))
    rest = [e for e in store if e[0] not in (source, target)]
    ends = {}
    for level, room, _, _ in rest:
        if level > target:
            low, high = ends.get(level, (room, room))
            ends[level] = (min(low, room), max(high, room))
    done = set()
    for room, age, name in both:
        if room in done:
            continue
        done.add(room)
        if name != "-" or any(low <= room <= high for low, high in ends.values()):
            rest.append((target, room, age, name))
    store = rest


for number in range(1, q):
    words = input().split()
    if words[0] == "flush":
        for w in words[1:]:
            room, name = w.split("=")
            store.append((0, int(room), -number, name))
        level = 0
        while level == 0 or len(of(level)) > base * grow ** (level - 1):
            pour(level, level + 1)
            level += 1
    deepest = max([e[0] for e in store], default=0)
    if not deepest:
        print("empty")
    elif words[0] == "flush":
        print(*[len(of(level)) for level in range(1, deepest + 1)])
    else:
        for level in range(1, deepest + 1):
            text = " ".join(f"{e[1]}={e[3]}" for e in sorted(of(level), key=lambda e: e[1]))
            print(f"{level}: {text or 'empty'}")
