import json


def take_in(files, languages):
    # TODO: every file is taken or left out with one reason
    return {"take": [f["name"] for f in files], "left": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(take_in(case["files"], case["languages"]), sort_keys=True))


main()
