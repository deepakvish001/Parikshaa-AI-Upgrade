import json

for _ in range(int(input())):
    case = json.loads(input())
    need, titles, gives = case["need"], case["archive"], case["gives"]
    wanted = min(need, len(titles))
    asked, start, call = [[0, need]], min(gives[0], wanted), 1
    while start < wanted:
        asked.append([start, need - start])
        start = min(wanted, start + (gives[call] if call < len(gives) else gives[-1]))
        call += 1
    print(json.dumps({"asked": asked, "maps": titles[:wanted]}, sort_keys=True))
