import sys

words = iter(sys.stdin.read().split())
size = int(next(words))
q = int(next(words))
version = {}
caches = {"front": [], "back": []}
count = {"front": [0, 0], "back": [0, 0]}
staff = ["doctor", "nurse"]
for _ in range(q):
    op = next(words)
    if op == "edit":
        p = next(words)
        version[p] = version.get(p, 0) + 1
        continue
    if op == "info":
        door = next(words)
        kept = caches[door]
        tail = [str(len(kept))]
        if kept:
            tail += [kept[0][0], kept[len(kept) - 1][0]]
        else:
            tail.append("-")
        print("open_file", count[door][0], count[door][1], " ".join(tail))
        continue
    role = next(words)
    p = next(words)
    if op == "front" and role not in staff:
        print("denied")
        continue
    cache = caches[op]
    found = None
    for i in range(len(cache)):
        if cache[i][0] == p:
            found = i
    if found is not None:
        count[op][0] += 1
        pair = cache.pop(found)
        cache.append(pair)
        print(pair[1])
        continue
    count[op][1] += 1
    if role not in staff:
        print("denied")
        continue
    value = "%s:v%d" % (p, version.get(p, 0))
    cache.append((p, value))
    while len(cache) > size:
        cache.pop(0)
    print(value)
