import json


def watch_calls(calls, changing, limit):
    # TODO: one verdict for each call
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(watch_calls(case["calls"], case["changing"], case["limit"])))


main()
