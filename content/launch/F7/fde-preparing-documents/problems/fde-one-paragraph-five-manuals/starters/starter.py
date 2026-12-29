import json


def merge_alike(parts, share):
    # TODO: one part for all that say the same, and never two numbers mixed up
    return [{"id": p["id"], "also": [], "models": [p["model"]]} for p in parts]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(merge_alike(case["parts"], case["share"]), sort_keys=True))


main()
