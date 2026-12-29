import json


def explain(times, limit):
    waits, accepted = [], []
    minute, used = -1, 0
    first = rush = 0
    for now in times:
        if minute < 0 or now - minute >= 60:
            minute, used = now, 0
        if used == limit:
            waits.append(60 - now % 60)
            continue
        used += 1
        waits.append(0)
        accepted.append(now)
        while now - accepted[first] >= 60:
            first += 1
        rush = max(rush, len(accepted) - first)
    return {"waits": waits, "rush": rush}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(explain(case["times"], case["limit"]), sort_keys=True))


main()
