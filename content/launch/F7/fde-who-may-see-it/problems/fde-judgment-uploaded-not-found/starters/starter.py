import json


def check_index(files, parts, now, grace):
    # TODO: group the parts by file, then ask the five questions in order
    return {"urgent": [], "late": [], "since": None}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(check_index(c["files"], c["parts"], c["now"], c["grace"]), sort_keys=True))


main()
