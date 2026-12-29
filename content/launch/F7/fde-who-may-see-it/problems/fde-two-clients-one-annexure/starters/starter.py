import json


def pack(questions, files, limit):
    # TODO: whose file is it, and whose pack?
    return {"packs": [], "refused": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(pack(c["questions"], c["files"], c["limit"]), sort_keys=True))


main()
