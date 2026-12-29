import json


def read_reply(status, body):
    # TODO: was the enquiry really saved?
    return {"saved": 0} if status == 200 else {"problem": "HTTP"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_reply(case["status"], case["body"]), sort_keys=True))


main()
