import json


def find_request(reply):
    # TODO: the reply may hold more than the JSON
    return json.loads(reply)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_request(case["reply"]), sort_keys=True))


main()
