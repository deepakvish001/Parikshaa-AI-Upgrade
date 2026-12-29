import json


def minutes_until_empty(waiting, arriving, workers, each, start):
    if waiting == 0:
        return 0
    spare = 24 * workers * each - sum(arriving)
    if spare <= 0:
        return None
    return -(-24 * waiting // spare)
    change = [arriving[(start + h) % 24] - workers * each for h in range(24)]
    day, lowest = 0, 0
    for c in change:
        day += 60 * c
        lowest = min(lowest, day)
    days = 0
    if waiting + lowest > 0:
        if day >= 0:
            return None
        days = (waiting + lowest - day - 1) // -day
    waiting += days * day
    for h, c in enumerate(change):
        if waiting + 60 * c <= 0:
            return days * 1440 + h * 60 + (waiting - c - 1) // -c
        waiting += 60 * c


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(minutes_until_empty(c["waiting"], c["arriving"], c["workers"], c["each"], c["start"])))


main()
