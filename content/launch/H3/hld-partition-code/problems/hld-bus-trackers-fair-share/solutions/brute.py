def spot(text, size):
    h = 0
    for c in text:
        h = (h + ord(c)) ** 3 % size
    return h


def place(bus, placed, servers, stands, size, extra):
    cap = 0
    while cap * 100 * len(servers) < (100 + extra) * (len(placed) + 1):
        cap += 1
    for step in range(size):
        for name in sorted(stands.get((spot(bus, size) + step) % size, ())):
            if name in servers and len([1 for row in placed if row[1] == name]) < cap:
                placed.append((bus, name))
                return name


q = int(input())
size, points, extra = map(int, input().split())
placed, servers, stands = [], set(), {}
for _ in range(q - 1):
    kind, word = input().split()
    if kind == "up":
        servers.add(word)
        for i in range(points):
            stands.setdefault(spot(f"{i + 1}#{word}", size), set()).add(word)
    elif kind == "close":
        placed = [row for row in placed if row[0] != word]
    elif kind == "down":
        servers.remove(word)
        lost = [row[0] for row in placed if row[1] == word]
        placed = [row for row in placed if row[1] != word]
        for bus in lost:
            print(bus, "->", place(bus, placed, servers, stands, size, extra))
        print("moved", len(lost))
    else:
        known = [row[1] for row in placed if row[0] == word]
        print(word, known[0] if known else place(word, placed, servers, stands, size, extra))
