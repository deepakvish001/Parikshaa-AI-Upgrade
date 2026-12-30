def fresh(n, limit):
    """The owner of each pass at the start of a window: dealt round and round."""
    return [i % n for i in range(limit)]


q = int(input())
n, limit, window = [int(x) for x in input().split()]
owners, begun = fresh(n, limit), 0
came = []
for _ in range(q - 1):
    words = input().split()
    now = int(words[1])
    if now // window != begun:
        owners, begun, came = fresh(n, limit), now // window, []
    if words[0] == "pay":
        who = int(words[2])
        came.append(who)
        if who in owners:
            owners.remove(who)
            print(who, "sent")
        else:
            print(who, "refused")
        continue
    present = [int(x) for x in words[2:]]
    table = [p for p in owners if p in present]
    owners = [p for p in owners if p not in present]
    needs = {p: 1 + came.count(p) for p in present}
    total = sum(needs.values())
    dealt = []
    for p in present:
        dealt += [p] * (len(table) * needs[p] // total)
    for p in present:
        if len(dealt) < len(table):
            dealt.append(p)
    owners += dealt
    came = [p for p in came if p not in present]
