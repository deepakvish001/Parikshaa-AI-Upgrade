def code(key):
    h = 0
    for c in key:
        h = (h + ord(c)) ** 3 % 9941
    return h


q = int(input())
count = int(input())
keys = []
for _ in range(q - 1):
    word = input().split()
    if word[0] == "put":
        if word[1] not in keys:
            keys.append(word[1])
        print(word[1], code(word[1]) % count)
    elif word[0] == "resize":
        old, count = count, int(word[1])
        rows = [f"{k} {code(k) % old} -> {code(k) % count}" for k in keys if code(k) % old != code(k) % count]
        for row in rows:
            print(row)
        print("moved", len(rows), "of", len(keys))
    else:
        print("loads", *[len([k for k in keys if code(k) % count == p]) for p in range(count)])
