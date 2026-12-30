q = int(input())
size, limit = [int(x) for x in input().split()]
reserved = 0
hands = {}
for _ in range(q - 1):
    kind, desk, *more = input().split()
    hand = hands.setdefault(desk, [])
    if kind == "crash":
        hand.clear()
        continue
    if not hand:
        if kind == "race":
            for m in more:
                reserved = min(limit, reserved + int(m))
        if reserved == limit:
            print(desk, "none")
            continue
        if more == ["before"]:
            print(desk, "down")
            continue
        fresh = [t for t in range(reserved + 1, reserved + size + 1) if t <= limit]
        reserved = fresh[-1]
        if more == ["after"]:
            print(desk, "down")
            continue
        hand.extend(fresh)
    print(desk, hand.pop(0))
print("saved", reserved)
