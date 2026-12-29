import json


def read_error(status, body):
    # TODO: four forms in, one form out
    answer = json.loads(body)
    return {"code": answer["error"]["code"], "message": answer["error"]["message"], "again": False}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_error(case["status"], case["body"]), sort_keys=True))


main()
