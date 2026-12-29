import json


def may_open(person, file):
    if "readers" not in file or file["readers"] is None:
        return False
    for name in file["readers"]:
        if name == person["name"]:
            return True
        for g in person["groups"]:
            if g == name:
                return True
    return False


for _ in range(int(input())):
    c = json.loads(input())
    wanted = sorted(set(c["words"]))
    files = sorted(c["files"], key=lambda f: f["id"])
    out = []
    for score in range(len(wanted), 0, -1):
        for f in files:
            padded = " " + f["text"] + " "
            if sum(" " + w + " " in padded for w in wanted) == score and may_open(c["person"], f):
                out.append(f["id"])
    print(json.dumps(out[:c["k"]]))
