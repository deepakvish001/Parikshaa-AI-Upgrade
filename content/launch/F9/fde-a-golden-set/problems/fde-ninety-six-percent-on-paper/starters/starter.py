import json


def find_leaks(examples, golden, callbacks, limit):
    # TODO: find the golden questions that the prompt gives away
    return {"leaks": [], "shown": [0, 0], "clean": [0, 0]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_leaks(case["examples"], case["golden"], case["callbacks"], case["limit"]), sort_keys=True))


main()
