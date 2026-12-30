def spot(text, size):
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


def walk(place, size, stands):
    while not stands[place]:
        place = (place + 1) % size
    return min(stands[place])


q = int(input())
size, n = map(int, input().split())
stands = [[] for _ in range(size)]
for _ in range(n):
    name, points = input().split()
    for i in range(int(points)):
        stands[spot(f"{i + 1}#{name}", size)].append(name)
whole = [walk(p, size, stands) for p in range(size)]
for _ in range(q - 1 - n):
    kind, word = input().split()
    if kind == "find":
        print(word, walk(spot(word, size), size, stands))
    else:
        print(word, "holds", whole.count(word))
