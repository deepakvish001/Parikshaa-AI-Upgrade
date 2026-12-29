import json


def cut_manual(lines, size):
    # TODO: keep small sections whole and open the big ones
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_manual(case["lines"], case["size"]), sort_keys=True))


main()
