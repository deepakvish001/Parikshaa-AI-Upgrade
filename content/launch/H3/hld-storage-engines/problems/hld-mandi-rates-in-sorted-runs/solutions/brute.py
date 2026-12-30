q = int(input())
limit = int(input())
history = []


def answer(crop):
    runs, table = [], {}
    for name, rate in history:
        table[name] = rate
        if len(table) >= limit:
            runs.insert(0, table)
            table = {}
    if crop in table:
        return table[crop], 0
    could = [r for r in runs if min(r) <= crop <= max(r)]
    for looks, r in enumerate(could, 1):
        if crop in r:
            return r[crop], looks
    return "none", len(could)


for _ in range(q - 1):
    words = input().split()
    if words[0] == "put":
        history.append((words[1], int(words[2])))
    else:
        print(*answer(words[1]))
