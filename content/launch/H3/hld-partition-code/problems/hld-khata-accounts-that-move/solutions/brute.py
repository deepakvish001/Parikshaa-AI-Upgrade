def spot(text, size):
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


def owners(keys, servers, size, points):
    first = [None] * size
    for name in sorted(servers, reverse=True):
        for i in range(points):
            first[spot(str(i + 1) + "#" + name, size)] = name
    result = {}
    for key in keys:
        place = spot(key, size)
        while first[place] is None:
            place = (place + 1) % size
        result[key] = first[place]
    return result


q = int(input())
size, points = map(int, input().split())
servers, keys = set(), set()
for _ in range(q - 1):
    kind, word = input().split()
    if kind == "put":
        keys.add(word)
        print(word, owners([word], servers, size, points)[word])
        continue
    before = owners(keys, servers, size, points) if servers else {}
    servers ^= {word}
    after = owners(keys, servers, size, points)
    rows = sorted(k for k in keys if before[k] != after[k])
    for k in rows:
        print(k, before[k], "->", after[k])
    print("moved", len(rows))
