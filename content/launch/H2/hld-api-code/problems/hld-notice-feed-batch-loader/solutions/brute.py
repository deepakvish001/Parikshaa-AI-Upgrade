q = int(input())
limit = int(input())
names, today, tomorrow, broken = [], [], [], 0
for _ in range(q - 1):
    word, *rest = input().split()
    if word in ("set", "drop"):
        names = [pair for pair in names if pair[0] != rest[0]]
        if word == "set":
            names.append(rest)
    elif word == "fail":
        broken = int(rest[0])
    elif word == "ask":
        today.append(rest)
    else:
        different = []
        for ask in today:
            if ask[1] not in different:
                different.append(ask[1])
        for place, key in enumerate(different):
            if place % limit == 0:
                print("call", " ".join(different[place:place + limit]))
        for ask in today:
            trip = different.index(ask[1]) // limit + 1
            known = [name for key, name in names if key == ask[1]]
            print(ask[0], "failed" if trip == broken else known[0] if known else "unknown")
            if len(ask) == 3:
                tomorrow.append([ask[0], ask[2]])
        today, tomorrow, broken = tomorrow, [], 0
