import json

for _ in range(int(input())):
    messages = json.loads(input())["messages"]
    answer = {}
    for truck in {m["truck"] for m in messages}:
        own = [m for m in messages if m["truck"] == truck]
        newest = sorted(own, key=lambda m: m["boot"] * 10**7 + m["n"])[-1]
        keys = [m["boot"] * 10**7 + m["n"] for m in own]
        late = sum(1 for i in range(1, len(keys)) if keys[i] <= max(keys[:i]))
        answer[truck] = {"door": newest["door"], "temp": newest["temp"], "late": late}
    print(json.dumps(answer, sort_keys=True))
