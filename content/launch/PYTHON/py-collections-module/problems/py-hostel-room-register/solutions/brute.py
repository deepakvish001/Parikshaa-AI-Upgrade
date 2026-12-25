import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
recs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
asks = data[2 + 2 * n:]
index = {}
for room, name in recs:
    index[room] = True
cache = {}
for room in asks[:q]:
    if room not in cache:
        found = []
        for r, name in recs:
            if r == room:
                found.append(name)
        cache[room] = " ".join(found) or "empty"
    print(cache[room])
print("rooms:", len(index))
