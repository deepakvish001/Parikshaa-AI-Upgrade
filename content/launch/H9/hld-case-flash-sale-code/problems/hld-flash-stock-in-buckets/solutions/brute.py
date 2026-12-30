q = int(input())
total, k, keep, pace = map(int, input().split())
# A lamp: [bucket, "free" or "held" or "paid", buyer, second of the hold]
lamps = [[i % k, "free", None, None] for i in range(total)]
handed = []
for _ in range(q - 1):
    kind, now, *who = input().split()
    now = int(now)
    for lamp in lamps:
        if lamp[1] == "held" and lamp[3] + keep <= now:
            lamp[1] = "free"
    counts = [0] * k
    for lamp in lamps:
        if lamp[1] == "free":
            counts[lamp[0]] += 1
    if kind == "free":
        print("free", *counts)
        continue
    buyer = int(who[0])
    mine = [lamp for lamp in lamps if lamp[1] != "free" and lamp[2] == buyer]
    state = mine[0][1] if mine else None
    if kind == "pay":
        answer = {"held": "paid", "paid": "again", None: "no hold"}[state]
        if state == "held":
            mine[0][1] = "paid"
    elif kind == "cancel":
        answer = "freed" if state == "held" else "no hold"
        if state == "held":
            mine[0][1] = "free"
    elif state is not None:
        answer = "again"
    elif all(lamp[1] == "paid" for lamp in lamps):
        answer = "sold out"
    elif sum(counts) == 0:
        answer = "wait"
    elif handed.count((now, buyer % k)) >= pace:
        answer = "busy"
    else:
        home = buyer % k
        if counts[home] == 0:
            source = counts.index(max(counts))
            going = [lamp for lamp in lamps if lamp[1] == "free" and lamp[0] == source]
            for lamp in going[: len(going) - len(going) // 2]:
                lamp[0] = home
        lamp = next(x for x in lamps if x[1] == "free" and x[0] == home)
        lamp[1:] = ["held", buyer, now]
        handed.append((now, home))
        answer = "held"
    print(buyer, answer)
