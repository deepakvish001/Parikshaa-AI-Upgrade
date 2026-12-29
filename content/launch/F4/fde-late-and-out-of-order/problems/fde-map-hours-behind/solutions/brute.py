import json

for _ in range(int(input())):
    c = json.loads(input())
    left, power, hour, passed = c["waiting"], c["workers"] * c["each"], c["start"], 0
    yesterday, answer = None, None
    while left > 0:
        if hour == c["start"]:
            if yesterday is not None and left >= yesterday:
                break
            yesterday = left
        come = c["arriving"][hour]
        if left + 60 * come <= 60 * power:
            while left > 0:
                left += come - power
                passed += 1
            break
        left += 60 * (come - power)
        passed += 60
        hour = hour + 1 if hour < 23 else 0
    print("null" if left > 0 else passed)
