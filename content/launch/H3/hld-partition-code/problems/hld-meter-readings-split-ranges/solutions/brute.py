q = int(input())
limit = int(input())
start = {1: 0}
where = {}


def cover(x):
    best = 1
    for number, s in start.items():
        if s <= x and s >= start[best]:
            best = number
    return best


for _ in range(q - 1):
    word = input().split()
    a = int(word[1])
    if word[0] == "find":
        print(a, cover(a))
    elif word[0] == "scan":
        b = int(word[2])
        inside = [(s, number) for number, s in start.items() if a < s <= b]
        print("scan", *[number for s, number in sorted(inside + [(-1, cover(a))])])
    elif a not in where:
        old = where[a] = cover(a)
        mine = [m for m in where if where[m] == old]
        if len(mine) > limit:
            new = len(start) + 1
            for _ in range(len(mine) // 2):
                mine.remove(min(mine))
            for m in mine:
                where[m] = new
            start[new] = min(mine)
            print("split", old, new, start[new])
