import json

for _ in range(int(input())):
    case = json.loads(input())
    good, waits = [], []
    for x in case["times"]:
        same = [y for y in good if int(y / 60) == int(x / 60)]
        if len(same) < case["limit"]:
            good.append(x)
            waits.append(0)
        else:
            w = 1
            while (x + w) % 60 != 0:
                w += 1
            waits.append(w)
    rush = 0
    for first in set(good):
        rush = max(rush, sum(1 for y in good if y in range(first, first + 60)))
    print(json.dumps({"waits": waits, "rush": rush}, sort_keys=True))
