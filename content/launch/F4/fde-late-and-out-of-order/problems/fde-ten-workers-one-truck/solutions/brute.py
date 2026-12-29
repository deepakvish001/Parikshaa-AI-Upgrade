import json

for _ in range(int(input())):
    case = json.loads(input())
    messages = case["messages"]
    left = [m[3] for m in messages]
    waiting, running, starts, now, came = [], {}, [], 0, 0
    while came < len(messages) or running or waiting:
        moments = [end for end, _ in running.values()]
        if came < len(messages):
            moments.append(messages[came][0])
        now = min(moments)
        for truck in [k for k, job in running.items() if job[0] == now]:
            i = running.pop(truck)[1]
            if left[i] > 0:
                left[i] -= 1
                waiting.append(i)
                waiting.sort()
        while came < len(messages) and messages[came][0] == now:
            waiting.append(came)
            came += 1
        rest = []
        for i in waiting:
            truck = messages[i][1]
            if truck in running or len(running) == case["workers"]:
                rest.append(i)
            else:
                running[truck] = (now + messages[i][2], i)
                starts.append([now, i + 1])
        waiting = rest
    print(json.dumps({"starts": starts, "end": now}, sort_keys=True))
