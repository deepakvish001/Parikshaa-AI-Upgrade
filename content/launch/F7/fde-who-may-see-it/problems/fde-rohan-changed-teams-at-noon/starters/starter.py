import json


def context(chat, now, members, files, found):
    # TODO: who is this person at the moment now?
    return {"history": [turn["n"] for turn in chat["turns"]], "files": found}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(context(c["chat"], c["now"], c["members"], c["files"], c["found"]), sort_keys=True))


main()
