import json


def context(chat, now, members, files, found):
    names = {chat["person"], *chat["login_groups"]}
    for row in members:
        if row["person"] == chat["person"] and row["from"] <= now and (row["to"] is None or now < row["to"]):
            names.add(row["group"])

    def may_open(file):
        return not names.isdisjoint(files.get(file, []))

    history = []
    for turn in chat["turns"]:
        if not all(may_open(s) for s in turn["sources"]):
            break
        history.append(turn["n"])
    return {"history": history, "files": [f for f in found if may_open(f)]}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(context(c["chat"], c["now"], c["members"], c["files"], c["found"]), sort_keys=True))


main()
