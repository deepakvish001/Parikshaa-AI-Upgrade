import json


class Bills:
    def __init__(self):
        pass
    ~ def night(self, locked, events):
        # TODO: work out the days with news, and send what changed
        return []


def main():
    for _ in range(int(input())):
        bills = Bills()
        nights = json.loads(input())["nights"]
        print(json.dumps([bills.night(n["locked"], n["events"]) for n in nights], sort_keys=True))


main()
