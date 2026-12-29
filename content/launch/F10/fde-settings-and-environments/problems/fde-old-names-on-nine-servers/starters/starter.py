import json


def bring_up_to_date(file, renames):
    # TODO: apply the renames, and note what each one found
    return {"settings": dict(file), "notes": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(bring_up_to_date(case["file"], case["renames"]), sort_keys=True))


main()
