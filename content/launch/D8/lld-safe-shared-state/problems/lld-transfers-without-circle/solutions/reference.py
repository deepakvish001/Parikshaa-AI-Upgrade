def settle(moves):
    left = dict(money)
    for a, b, x in moves:
        if a == b or left[a] < x:
            return "no"
        left[a] -= x
        left[b] += x
    money.update(left)
    return "yes"


money = {}
for _ in range(int(input())):
    op, *a = input().split()
    a = [int(x) for x in a]
    if op == "open":
        money[a[0]] = a[1]
    elif op == "move":
        print(settle([a]))
    elif op == "settle":
        print(settle([a[i:i + 3] for i in range(1, len(a), 3)]))
    elif op == "show":
        print(money[a[0]])
    elif op == "total":
        print(sum(money.values()))
    elif op == "cross":
        ok = money[a[0]] >= a[2] and money[a[1]] >= a[3]
        print(settle([(a[0], a[1], a[2]), (a[1], a[0], a[3])]).replace("yes", "yes yes") if ok else "skip")
    elif op == "ring":
        print(len(money) if min(money.values()) >= a[0] else "skip")
    elif op == "pair":
        print("together", settle([(a[0], a[1], a[4])]), settle([(a[2], a[3], a[4])]))
    else:
        print(money[a[0]] + money[a[1]], settle([(a[1], a[0], a[2])]))
